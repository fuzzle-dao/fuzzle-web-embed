/* Fuzzle embed helper, v1 (2026-09-30). Puts the talking Fuzzle in an element of your page and wraps the postMessage contract.
 *
 *   <div id="fuzzle" style="width:420px;height:560px"></div>
 *   <script src="https://YOUR-EMBED-HOST/fuzzle-embed.js"></script>
 *   <script>
 *     const fz = FuzzleEmbed.mount('#fuzzle', { src: 'https://YOUR-EMBED-HOST/', collection: 'fuzzles', id: 710, bg: '#2d2945' });
 *     fz.on('loaded', e => console.log('up:', e.name));
 *     fz.think(true);                               // while your page waits for the brain (a listening pose, no bubble)
 *     fz.say(replyText, wavArrayBuffer, action);    // the brain's reply: text, the /tts WAV, fuzzle.action if any
 *   </script>
 *
 * Events (fz.on(name, fn)): boot {progress 0..1}, ready {api, furMode}, progress {parts, of, bytes, totalBytes}, loaded {id, name,
 * fullName, personality, fur}, speaking {on, audible}, error {code, message}, room. '*' receives every event. Full contract: README.md.
 * Options besides src/collection/id/bg: room, bundles, fur ('auto' | 'real' | 'static' | 'none'), furDensity (0.05..1), gpu ('webgl2'),
 * reloadOnContextLoss (default true: when the browser drops the graphics context the frame reloads once by itself).
 */
(function (root) {
  'use strict';

  function mount(target, opts) {
    opts = opts || {};
    var el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) throw new Error('FuzzleEmbed.mount: no element ' + target);
    if (!opts.src) throw new Error('FuzzleEmbed.mount: opts.src (the embed address) is required');
    var bg = String(opts.bg || '#2d2945').replace('#', '');
    var q = new URLSearchParams();
    q.set('collection', opts.collection || 'fuzzles');
    if (opts.id != null && opts.id !== '') q.set('id', String(opts.id));
    q.set('bg', bg);
    if (opts.room) q.set('room', opts.room);
    if (opts.bundles) q.set('bundles', opts.bundles);
    if (opts.fur) q.set('fur', opts.fur);
    if (opts.furDensity != null) q.set('furdensity', String(opts.furDensity));
    if (opts.gpu) q.set('gpu', opts.gpu);
    q.set('origin', location.origin);
    var src = opts.src + (opts.src.indexOf('?') < 0 ? '?' : '&') + q.toString();

    var iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = opts.title || 'Fuzzle';
    iframe.allow = 'autoplay';               // sound without a click inside the frame, once the page has had one
    iframe.setAttribute('credentialless', ''); // required when parent page uses COEP credentialless (/chat)
    iframe.setAttribute('loading', 'eager');
    iframe.style.cssText = 'border:0;width:100%;height:100%;display:block;background:#' + bg + ';color-scheme:normal';
    el.appendChild(iframe);

    var embedOrigin = new URL(src, location.href).origin;
    var ready = false, pending = [], listeners = {}, lastLoad = null, reloads = 0;

    function reload() {
      ready = false;
      var s = src;
      if (lastLoad) { var u = new URL(src, location.href); u.searchParams.set('collection', lastLoad.collection); u.searchParams.set('id', lastLoad.id); s = u.toString(); }
      iframe.src = s;
    }

    function emit(name, data) {
      (listeners[name] || []).slice().forEach(function (fn) { try { fn(data); } catch (e) { console.error(e); } });
    }
    function send(msg, transfer) {
      if (!ready) { pending.push([msg, transfer]); return; }
      iframe.contentWindow.postMessage(msg, embedOrigin, transfer || []);
    }
    function onMessage(ev) {
      if (ev.source !== iframe.contentWindow) return;
      var d = ev.data;
      if (!d || typeof d.type !== 'string' || d.type.indexOf('fuzzle:') !== 0) return;
      if (d.type === 'fuzzle:ready' && !ready) {
        ready = true;
        pending.splice(0).forEach(function (x) { send(x[0], x[1]); });
      }
      if (d.type === 'fuzzle:error' && d.code === 'context-lost' && opts.reloadOnContextLoss !== false && reloads < 1) { reloads++; setTimeout(reload, 250); }
      var name = d.type.slice(7);
      emit(name, d);
      emit('*', d);
    }
    window.addEventListener('message', onMessage);

    return {
      iframe: iframe,
      get ready() { return ready; },
      load: function (collection, id) { lastLoad = { collection: collection || 'fuzzles', id: String(id) }; send({ type: 'fuzzle:load', collection: lastLoad.collection, id: lastLoad.id }); },
      reload: reload,
      /* wav: ArrayBuffer | Uint8Array | Blob | base64 string; or pass {wavUrl} as opts. opts.mute: your page plays the WAV itself. */
      say: function (text, wav, action, o) {
        o = o || {};
        var msg = { type: 'fuzzle:say', text: text || '', action: action || null, mute: !!o.mute };
        if (o.wavUrl) msg.wavUrl = o.wavUrl; else if (wav) msg.wav = wav;
        send(msg);
      },
      stop: function () { send({ type: 'fuzzle:stop' }); },
      think: function (on) { send({ type: 'fuzzle:think', on: on !== false }); },
      on: function (name, fn) { (listeners[name] = listeners[name] || []).push(fn); return this; },
      off: function (name, fn) { listeners[name] = (listeners[name] || []).filter(function (f) { return f !== fn; }); return this; },
      destroy: function () { window.removeEventListener('message', onMessage); iframe.remove(); listeners = {}; }
    };
  }

  root.FuzzleEmbed = { mount: mount, version: 'embed-1' };
})(typeof window !== 'undefined' ? window : this);
