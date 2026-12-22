(() => {
  'use strict';

  const button = document.getElementById('try-canvas');
  if (!button || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;

  const launcherURL = document.currentScript.src || document.baseURI;
  const dialog = document.createElement('dialog');
  dialog.className = 'try-canvas-dialog';
  dialog.setAttribute('aria-labelledby', 'try-canvas-title');
  dialog.innerHTML = `
    <div class="try-canvas-shell">
      <header class="try-canvas-bar">
        <h2 id="try-canvas-title">Aftergreen <small>Local sample</small></h2>
        <form method="dialog"><button type="submit" autofocus>Close <span aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="mx-action" style="color:currentColor" aria-hidden="true"><path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M9.16998 14.83L14.83 9.17004" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M14.83 14.83L9.16998 9.17004" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></button></form>
      </header>
      <div class="try-canvas-viewport">
        <p class="try-canvas-status" role="status">Opening the sample…</p>
      </div>
    </div>
  `;
  document.body.append(dialog);

  const viewport = dialog.querySelector('.try-canvas-viewport');
  const status = dialog.querySelector('.try-canvas-status');
  let frame;
  let loading = false;
  let opener = button;
  let pending;

  function showError() {
    loading = false;
    status.textContent = 'The local sample could not load. Close it and try again.';
  }

  function openDestination() {
    if (!dialog.open || !frame || loading || !pending) return;
    frame.contentWindow.postMessage(pending, '*');
    pending = null;
  }

  function mountSample(encoded) {
    let html;
    try {
      html = new TextDecoder().decode(Uint8Array.from(atob(encoded), character => character.charCodeAt(0)));
    } catch {
      showError();
      return;
    }
    frame = document.createElement('iframe');
    // The child has an opaque origin. The frame name supplies the launcher origin for its message checks.
    frame.name = window.origin;
    frame.title = 'Aftergreen sample recovery workspace';
    frame.setAttribute('sandbox', 'allow-scripts allow-downloads');
    frame.setAttribute('referrerpolicy', 'no-referrer');
    frame.hidden = true;
    frame.addEventListener('load', () => {
      frame.hidden = false;
      status.hidden = true;
      loading = false;
      openDestination();
    }, { once: true });
    frame.srcdoc = html;
    viewport.append(frame);
  }

  function loadSample() {
    if (frame || loading) return;
    loading = true;
    status.textContent = 'Opening the sample…';

    const inline = document.getElementById('sample-data');
    if (inline?.textContent.trim()) {
      mountSample(inline.textContent.trim());
      return;
    }

    const asset = document.createElement('script');
    asset.src = new URL('assets/aftergreen-sample.js', launcherURL).href;
    asset.addEventListener('load', () => {
      const encoded = asset.dataset.sample;
      asset.remove();
      if (!encoded) {
        showError();
        return;
      }

      mountSample(encoded);
    }, { once: true });
    asset.addEventListener('error', () => {
      asset.remove();
      showError();
    }, { once: true });
    document.head.append(asset);
  }

  function launch(trigger, destination = null) {
    if (dialog.open) return;
    opener = trigger;
    pending = destination;
    dialog.showModal();
    document.documentElement.classList.add('try-canvas-open');
    loadSample();
    openDestination();
  }

  for (const el of document.querySelectorAll("#try-canvas, [data-action=canvas]")) el.addEventListener("click", () => launch(el));
  const destinations = new Map([
    ['pilot', 'aftergreen:sample-pilot'],
    ['ledger', 'aftergreen:sample-ledger'],
  ]);
  for (const trigger of document.querySelectorAll('button[data-action="pilot"], button[data-action="ledger"]')) {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', () => launch(trigger, destinations.get(trigger.dataset.action)));
  }
  dialog.addEventListener('close', () => {
    pending = null;
    frame?.contentWindow.postMessage('aftergreen:sample-cancel', '*');
    document.documentElement.classList.remove('try-canvas-open');
    opener.focus({ preventScroll: true });
  });
  window.addEventListener('message', (event) => {
    if (dialog.open && frame && event.source === frame.contentWindow && event.origin === 'null' && event.data === 'aftergreen:sample-escape') dialog.close();
  });

  button.setAttribute('aria-haspopup', 'dialog');
  button.hidden = false;
})();
