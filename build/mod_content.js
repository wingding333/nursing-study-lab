/* mod_content.js — optional content source adapter (exam-content-server).
 *
 * Default: OFF. The lab uses its bundled pools (ADR-3) and never touches the
 * network, so it works offline on exam day exactly as before.
 *
 * When a content API is configured, the lab fetches an exam before boot and
 * merges its items into the live pools (QB/TR/MK/XQ/SW/PM). ANY failure or
 * timeout falls back silently to the bundled content.
 *
 * Configure (in the browser console or a settings control):
 *   localStorage['n316e4:contentApi']  = 'https://your-host.example'   // server base, must be https + CORS-allowed + reachable by this page
 *   localStorage['n316e4:contentExam'] = 'nurs316-exam4'               // exam id to load
 *   localStorage['n316e4:contentMode'] = 'merge' | 'replace'           // default 'merge'
 *
 * NOTE: a claude.ai-hosted artifact cannot reach http://localhost; point this
 * at a public https host. NGN uses a different schema and is left to bundled
 * content; this adapter handles the multiple-choice pools only.
 */
(function () {
  var LAB_POOLS = { QB: typeof QB !== 'undefined' && QB, TR: typeof TR !== 'undefined' && TR,
                    MK: typeof MK !== 'undefined' && MK, XQ: typeof XQ !== 'undefined' && XQ,
                    SW: typeof SW !== 'undefined' && SW, PM: typeof PM !== 'undefined' && PM };

  // Pure mapper: server item -> lab item shape. Exported for tests.
  function mapItem(it) {
    var opts = (it.options || []).map(function (text, i) {
      return [text, i === it.answer ? 1 : 0, i === it.answer ? (it.rationale || '') : ''];
    });
    return { id: it.id, tp: it.topic, fx: it.fx, fmt: 'mc',
             stem: /^\s*</.test(it.stem || '') ? it.stem : ('<p>' + (it.stem || '') + '</p>'),
             o: opts, src: it.cite || '' };
  }

  function mergeInto(arr, items, mode) {
    if (!arr) return;
    if (mode === 'replace') arr.length = 0;
    var byId = {}; arr.forEach(function (x, i) { byId[x.id] = i; });
    items.forEach(function (raw) {
      var m = mapItem(raw);
      if (byId[m.id] != null) arr[byId[m.id]] = m; else arr.push(m);
    });
  }

  function loadThenBoot(done) {
    var base, exam;
    try {
      base = localStorage.getItem('n316e4:contentApi');
      exam = localStorage.getItem('n316e4:contentExam');
    } catch (e) { base = null; }
    if (!base || !exam) return done();           // not configured -> bundled content

    var mode = 'merge';
    try { mode = localStorage.getItem('n316e4:contentMode') || 'merge'; } catch (e) {}

    var ctl = new AbortController();
    var timer = setTimeout(function () { ctl.abort(); }, 4000); // never hang the page

    fetch(base.replace(/\/$/, '') + '/api/exams/' + encodeURIComponent(exam), { signal: ctl.signal })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (data) {
        var pools = (data && data.pools) || {};
        Object.keys(pools).forEach(function (key) {
          if (LAB_POOLS[key]) mergeInto(LAB_POOLS[key], pools[key] || [], mode);
        });
      })
      .catch(function () { /* offline / blocked / bad data -> keep bundled pools */ })
      .finally(function () { clearTimeout(timer); done(); });
  }

  // Wrap boot: run the optional async load first, then the original boot once.
  // (Named origBoot, capital B, so this module never contains the lowercase
  // boot-call token that tools/check.js strips by naive first-match replace.)
  if (typeof boot === 'function') {
    var origBoot = boot;
    boot = function () { loadThenBoot(function () { origBoot(); }); };
  }

  // Expose the mapper for the node unit test (no effect in the browser).
  if (typeof module !== 'undefined' && module.exports) module.exports = { mapItem: mapItem, mergeInto: mergeInto };
})();
