/**
 * gene-runner.js — shared WASM loader and Run-button handler for the Gene website.
 *
 * Lazy-loads the gene-new WASM host (/wasm/gene.js) on the first button click, then handles all
 * .gene-run-btn and .gene-clear-btn clicks via event delegation.
 */
(function () {
  'use strict';

  var STATUS_NAME = { 1: 'error', 2: 'panic', 3: 'syntax error' };

  var state = {
    loading: false,
    ready: false,
    loadError: false,
    queue: [], // [{code, cb}]
    module: null,
  };

  // Loads the gene-new WASM host. /wasm/gene.js is an Emscripten MODULARIZE
  // bundle: as a classic script it defines the global factory GeneModule(),
  // which returns a promise for the instantiated module.
  function loadWasm() {
    if (state.loading || state.ready || state.loadError) return;
    state.loading = true;

    function fail() {
      state.loading = false;
      state.loadError = true;
      var q = state.queue.slice();
      state.queue = [];
      q.forEach(function (item) {
        item.cb('Failed to load the Gene WASM module. Check that /wasm/gene.js and /wasm/gene.wasm exist.', true);
      });
    }

    var script = document.createElement('script');
    script.src = '/wasm/gene.js';
    script.async = true;
    script.onerror = fail;
    script.onload = function () {
      window
        .GeneModule({
          locateFile: function (path) {
            return '/wasm/' + path;
          },
        })
        .then(function (mod) {
          state.module = mod;
          state.ready = true;
          state.loading = false;
          var q = state.queue.slice();
          state.queue = [];
          q.forEach(function (item) { doEval(item.code, item.cb); });
        })
        .catch(fail);
    };
    document.body.appendChild(script);
  }

  // The host ABI: copy the source into guest memory, gene_eval returns a result
  // handle, then read the status, rendered value, and captured output.
  function geneEval(M, src) {
    var bytes = new TextEncoder().encode(src);
    var p = M._gene_alloc(bytes.length);
    if (bytes.length > 0 && p === 0) throw new Error('gene_alloc failed');
    if (bytes.length > 0) M.HEAPU8.set(bytes, p);
    var h = M._gene_eval(p, bytes.length);
    if (h === 0) throw new Error('gene_eval rejected the input');
    M._gene_free(p);
    function read(ptr, len) {
      return len === 0 ? '' : new TextDecoder().decode(M.HEAPU8.subarray(ptr, ptr + len));
    }
    var result = {
      status: M._gene_result_status(h),
      value: read(M._gene_result_text_ptr(h), M._gene_result_text_len(h)),
      out: read(M._gene_result_out_ptr(h), M._gene_result_out_len(h)),
    };
    M._gene_result_free(h);
    return result;
  }

  function doEval(code, cb) {
    try {
      var r = geneEval(state.module, code);
      if (r.status !== 0) {
        var label = STATUS_NAME[r.status] || 'status ' + r.status;
        cb((r.out ? r.out : '') + '[' + label + '] ' + r.value, true);
        return;
      }
      // Printed output first; the final value only when it says something.
      var text = r.out;
      if (r.value !== 'nil' || !text) text += (text && !text.endsWith('\n') ? '\n' : '') + '=> ' + r.value;
      cb(text, false);
    } catch (err) {
      cb(err && err.message ? err.message : String(err), true);
    }
  }

  function runCode(code, cb) {
    if (state.ready) {
      doEval(code, cb);
    } else if (state.loadError) {
      cb('The Gene WASM module failed to load. Check the browser console for details.', true);
    } else {
      state.queue.push({ code: code, cb: cb });
      loadWasm();
    }
  }

  // ── Run button ─────────────────────────────────────────────────────────────
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.gene-run-btn');
    if (!btn) return;

    var runner = btn.closest('.code-runner');
    if (!runner) return;

    var codeEl = runner.querySelector('code');
    var outputPanel = runner.querySelector('.cr-output');
    var outputPre = runner.querySelector('.cr-output-pre');
    if (!codeEl || !outputPanel || !outputPre) return;

    var code = codeEl.textContent;
    btn.disabled = true;
    btn.textContent = '\u27F3 Running\u2026';
    outputPanel.hidden = false;
    outputPre.textContent = '\u2026';
    outputPre.className = 'cr-output-pre';

    runCode(code, function (result, isError) {
      outputPre.textContent = result || (isError ? '(error — no message)' : '(no output)');
      outputPre.className = isError ? 'cr-output-pre error' : 'cr-output-pre';
      btn.disabled = false;
      btn.textContent = '\u25B6 Run';
    });
  });

  // ── Clear button ───────────────────────────────────────────────────────────
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.gene-clear-btn');
    if (!btn) return;
    var runner = btn.closest('.code-runner');
    if (!runner) return;
    var panel = runner.querySelector('.cr-output');
    if (panel) panel.hidden = true;
  });

  // ── Public API ─────────────────────────────────────────────────────────────
  window.GeneRunner = { run: runCode };
})();
