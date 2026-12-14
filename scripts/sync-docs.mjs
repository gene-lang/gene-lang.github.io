#!/usr/bin/env node
//
// Copy the generated Gene documentation corpus into the Astro site.
//
// Source: <gene repo>/build/docs (written by `gene doc build`):
//   manifest.gene  page metadata
//   llms.txt       index order, summaries, and reference groups
//   md/            one Markdown page per id
//
// Output:
//   src/content/docs/<slug>.md   Markdown pages for the Astro content collection
//   src/data/docs.json           page metadata and navigation
//   public/llms.txt              the generated index with site URLs
//
// Usage: npm run sync-docs -- [path/to/build/docs]

import {
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	rmSync,
	statSync,
	writeFileSync,
} from 'node:fs';
import { dirname, join, posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(
	process.argv[2] || process.env.GENE_DOCS_DIR || join(root, '..', 'gene-new', 'build', 'docs'),
);
const mdRoot = join(source, 'md');
const manifestPath = join(source, 'manifest.gene');
const indexTextPath = join(source, 'llms.txt');
const contentRoot = join(root, 'src', 'content', 'docs');
const dataPath = join(root, 'src', 'data', 'docs.json');
const llmsPath = join(root, 'public', 'llms.txt');
const siteOrigin = 'https://gene-lang.github.io';
const repoUrl = 'https://github.com/gene-lang/gene';

if (!existsSync(mdRoot) || !existsSync(manifestPath) || !existsSync(indexTextPath)) {
	console.error(`No documentation corpus at ${source}.`);
	console.error('Build it first with `gene doc build` in the Gene repository.');
	process.exit(1);
}

// ---------------------------------------------------------------------------
// Ids, file names, and URLs

// The corpus stores capital letters as `^` + lowercase so `List` and `list`
// stay separate on case-insensitive filesystems. Decode that to the real id.
function idFromStoragePath(relativePath) {
	let out = '';
	let i = 0;
	while (i < relativePath.length) {
		if (relativePath[i] === '^' && i + 1 < relativePath.length) {
			out += relativePath[i + 1].toUpperCase();
			i += 2;
		} else {
			out += relativePath[i];
			i += 1;
		}
	}
	return out;
}

// A URL and file-name safe slug for an id. Lowercase letters, digits, `-`,
// and `_` stay. A capital letter is `~` + lowercase, and every other character
// is `~` + its two-digit hex code. `~` is not used in ids, so this is
// unambiguous. A leading `_` is escaped because content collections ignore
// files and directories whose names start with `_`.
function slugSegment(segment) {
	let out = '';
	for (const char of segment) {
		if (/[a-z0-9_-]/.test(char)) {
			out += char;
		} else if (/[A-Z]/.test(char)) {
			out += '~' + char.toLowerCase();
		} else {
			out += '~' + char.codePointAt(0).toString(16).padStart(2, '0');
		}
	}
	if (out.startsWith('_')) {
		out = '~5f' + out.slice(1);
	}
	return out;
}

function slugForId(id) {
	return id.split('/').map(slugSegment).join('/');
}

function pageUrl(id) {
	return `/docs/${slugForId(id)}`;
}

// ---------------------------------------------------------------------------
// Reading the corpus

function walk(dir) {
	const files = [];
	for (const name of readdirSync(dir)) {
		const full = join(dir, name);
		if (statSync(full).isDirectory()) {
			files.push(...walk(full));
		} else if (name.endsWith('.md')) {
			files.push(full);
		}
	}
	return files;
}

function parseQuoted(text, index) {
	const match = text.slice(index).match(/^"(?:[^"\\]|\\.)*"/);
	if (!match) throw new Error(`Expected a quoted string at: ${text.slice(index, index + 60)}`);
	return JSON.parse(match[0]);
}

function field(line, name) {
	const at = line.indexOf(`^${name} `);
	if (at < 0) throw new Error(`Missing ^${name} in manifest line: ${line.slice(0, 80)}`);
	return parseQuoted(line, at + name.length + 2);
}

const manifestText = readFileSync(manifestPath, 'utf8');
const manifestById = new Map();
for (const line of manifestText.split('\n')) {
	if (!line.includes('{^id ')) continue;
	const id = field(line, 'id');
	const kind = field(line, 'kind');
	const parent = field(line, 'parent');
	const title = field(line, 'title');
	const summary = field(line, 'summary');
	const sizeMatch = line.match(/\^size (\d+)/);
	manifestById.set(id, {
		id,
		slug: slugForId(id),
		kind,
		parent,
		title,
		summary,
		size: sizeMatch ? Number(sizeMatch[1]) : 0,
	});
}
const commit = manifestText.match(/\^gene_commit "([^"]*)"/)?.[1] ?? '';

const markdownById = new Map();
for (const file of walk(mdRoot)) {
	const relativePath = file.slice(mdRoot.length + 1).replaceAll('\\', '/');
	const id = idFromStoragePath(relativePath.slice(0, -3));
	markdownById.set(id, { relativePath, text: readFileSync(file, 'utf8') });
}

for (const id of markdownById.keys()) {
	if (!manifestById.has(id)) {
		console.warn(`warning: ${id} has a Markdown file but no manifest entry`);
	}
}
for (const id of manifestById.keys()) {
	if (!markdownById.has(id)) {
		console.warn(`warning: ${id} has a manifest entry but no Markdown file`);
	}
}

// The llms.txt index keeps the book's reading order and the reference groups.
function parseIndex(text) {
	const book = [];
	const groups = [];
	let section = '';
	let group = null;
	for (const line of text.split('\n')) {
		if (line === '## Book') {
			section = 'book';
			group = null;
			continue;
		}
		if (line === '## Reference') {
			section = 'reference';
			group = null;
			continue;
		}
		if (line.startsWith('## ')) {
			section = '';
			continue;
		}
		if (line.startsWith('### ')) {
			if (section === 'reference') {
				group = { title: line.slice(4).trim(), itemIds: [] };
				groups.push(group);
			}
			continue;
		}
		const match = line.match(/^- \[(.+?)\]\((.+?)\)(?: — (.*?))? \(([^)]+)\)$/);
		if (!match) continue;
		const [, title, link, summary] = match;
		if (!link.startsWith('md/') || !link.endsWith('.md')) continue;
		const id = link.slice(3, -3);
		const item = { id, title, summary: summary ?? '' };
		if (section === 'book') {
			book.push(item);
		} else if (section === 'reference' && group) {
			group.itemIds.push(item);
		}
	}
	return { book, groups: groups.filter((entry) => entry.itemIds.length > 0) };
}

const index = parseIndex(readFileSync(indexTextPath, 'utf8'));

// Reference groups list each namespace once. Use them to associate entries
// with the group and namespace they belong to.
const namespaceGroups = new Map();
for (const group of index.groups) {
	for (const item of group.itemIds) {
		namespaceGroups.set(item.id, group.title);
	}
}

function nearestNamespace(id) {
	const parts = id.split('/');
	for (let count = parts.length; count > 0; count -= 1) {
		const candidate = parts.slice(0, count).join('/');
		if (namespaceGroups.has(candidate)) return candidate;
	}
	return null;
}

// ---------------------------------------------------------------------------
// Rewriting links

function resolveDocId(sourceId, target) {
	if (!target.endsWith('.md')) return null;
	return posix.normalize(posix.join(posix.dirname(sourceId), target.slice(0, -3)));
}

function repoLink(sourceRelativePath, target) {
	// Source links to files in the repository are relative to the page's
	// Markdown location (`<repo>/build/docs/md`). Three `..` segments reach
	// the repository root from there.
	const resolved = posix.normalize(posix.join(posix.dirname(sourceRelativePath), target));
	if (!resolved.startsWith('../')) return null;
	const parts = resolved.split('/');
	let up = 0;
	while (parts[up] === '..') up += 1;
	if (up !== 3) return null;
	return `${repoUrl}/blob/main/${parts.slice(3).join('/')}`;
}

const warnings = [];
// The generated index and page listings end each row with the page size for
// the AI-facing corpus. On the website the size is noise.
const stripPageSize = (line) => line.replace(/ \([0-9.]+ (?:B|KB|MB|GB)\)$/, '');

function rewriteLinks(text, id, relativePath) {
	const lines = text.split('\n');
	let fence = false;
	return lines
		.map((line) => {
			if (/^\s*```/.test(line)) {
				fence = !fence;
				return line;
			}
			if (fence) return line;
			const rewritten = line.replace(/\]\(([^)\n]+)\)/g, (whole, target) => {
				if (/^(https?:|mailto:)/.test(target) || target.startsWith('#')) return whole;
				const hashAt = target.indexOf('#');
				const anchor = hashAt >= 0 ? target.slice(hashAt) : '';
				const pathPart = hashAt >= 0 ? target.slice(0, hashAt) : target;
				const docId = resolveDocId(id, pathPart);
				if (docId && manifestById.has(docId)) {
					return `](${pageUrl(docId)}${anchor})`;
				}
				const external = repoLink(relativePath, pathPart);
				if (external) {
					return `](${external}${anchor})`;
				}
				warnings.push(`${id}: unresolved link ${target}`);
				return whole;
			});
			return rewritten.startsWith('- [') ? stripPageSize(rewritten) : rewritten;
		})
		.join('\n');
}

// ---------------------------------------------------------------------------
// Building the site data

const sectionIdsForChapter = (chapterId) => {
	const source = markdownById.get(chapterId);
	if (!source) return [];
	const found = [];
	const seen = new Set();
	for (const match of source.text.matchAll(/\]\(([^)\n]+\.md)\)/g)) {
		const targetId = resolveDocId(chapterId, match[1]);
		const target = targetId ? manifestById.get(targetId) : null;
		if (target && target.kind === 'section' && target.parent === chapterId && !seen.has(targetId)) {
			seen.add(targetId);
			found.push(targetId);
		}
	}
	for (const page of manifestById.values()) {
		if (page.kind === 'section' && page.parent === chapterId && !seen.has(page.id)) {
			seen.add(page.id);
			found.push(page.id);
		}
	}
	return found;
};

const pageRef = (id) => {
	const page = manifestById.get(id);
	if (!page) return null;
	return {
		id: page.id,
		slug: page.slug,
		title: page.title,
		summary: page.summary,
		size: page.size,
	};
};

const book = index.book
	.map((item) => {
		const page = manifestById.get(item.id);
		if (!page) {
			console.warn(`warning: book page ${item.id} is in llms.txt but not the manifest`);
			return null;
		}
		const sections = sectionIdsForChapter(item.id).map(pageRef).filter(Boolean);
		return {
			...pageRef(item.id),
			sections,
		};
	})
	.filter(Boolean);

const groups = index.groups.map((group) => ({
	title: group.title,
	items: group.itemIds
		.map((item) => {
			const page = manifestById.get(item.id);
			if (!page) {
				console.warn(`warning: reference page ${item.id} is in llms.txt but not the manifest`);
				return null;
			}
			return pageRef(item.id);
		})
		.filter(Boolean),
}));

const pages = {};
for (const page of manifestById.values()) {
	const namespaceId = page.id.startsWith('lib/') ? nearestNamespace(page.id) : null;
	pages[page.slug] = {
		...page,
		namespaceId,
		group: namespaceId ? namespaceGroups.get(namespaceId) ?? null : null,
	};
}

// Rewrite a site-facing llms.txt: its page links should open the HTML pages.
function rewriteIndexLinks(text) {
	return text
		.split('\n')
		.map((line) => {
			const rewritten = line.replace(/\]\(([^)\n]+)\)/g, (whole, target) => {
				if (target.startsWith('md/') && target.endsWith('.md')) {
					const id = target.slice(3, -3);
					if (manifestById.has(id)) return `](${siteOrigin}${pageUrl(id)})`;
				}
				if (target.startsWith('../../')) {
					return `](${repoUrl}/blob/main/${target.slice(6)})`;
				}
				return whole;
			});
			return rewritten.startsWith('- [') ? stripPageSize(rewritten) : rewritten;
		})
		.join('\n');
}

// Write the Markdown pages for the content collection.
if (existsSync(contentRoot)) rmSync(contentRoot, { recursive: true, force: true });
mkdirSync(contentRoot, { recursive: true });
for (const [id, page] of manifestById) {
	const source = markdownById.get(id);
	if (!source) continue;
	const outputPath = join(contentRoot, ...page.slug.split('/')) + '.md';
	mkdirSync(dirname(outputPath), { recursive: true });
	writeFileSync(outputPath, rewriteLinks(source.text, id, source.relativePath));
}

mkdirSync(dirname(dataPath), { recursive: true });
writeFileSync(
	dataPath,
	JSON.stringify(
		{
			source: {
				commit,
				pages: manifestById.size,
				bookChapters: book.length,
				referenceGroups: groups.length,
			},
			book,
			groups,
			pages,
		},
		null,
		2,
	) + '\n',
);
writeFileSync(llmsPath, rewriteIndexLinks(readFileSync(indexTextPath, 'utf8')));

console.log(`Synced ${manifestById.size} documentation pages from ${source}`);
console.log(`  book chapters: ${book.length}`);
console.log(`  reference groups: ${groups.length}`);
if (warnings.length > 0) {
	console.warn(`  ${warnings.length} link warning(s):`);
	for (const warning of warnings.slice(0, 20)) console.warn(`    ${warning}`);
	if (warnings.length > 20) console.warn(`    ...and ${warnings.length - 20} more`);
}
