/* MotherBoard development feedback widget.
 * Parts: hostname gate, isolated controls, lazy screen capture, annotation, and retryable delivery.
 * Run: serve the repo as dev.mothering.app and tap Feedback; other hosts do nothing.
 * Tests: /tmp/pass26-test.mjs; results and screenshot review in PASS26-CHANGES.md.
 */
if (location.hostname !== "dev.mothering.app") {
  /* End this script here on every other host. All executable work is in the else. */
} else {
  /* Development lifecycle.
   * Flow: mount controls, capture on demand, review, then send only on Submit.
   * Invariants: no work outside the exact dev host; no library load before a tap;
   * no page data changes; failed sends retain the note and screenshot.
   * Tests: /tmp/pass26-test.mjs exercises host isolation, captures, and send retries.
   */
  const LIBRARY_URL = new URL('vendor/html-to-image.js', document.currentScript.src).href;
  const FEEDBACK_URL = 'https://sync.mothering.app/v1/feedback';
  const MAX_SCREENSHOT_WIDTH = 1200;
  const JPEG_QUALITY = 0.72;
  const EDGE_GAP_PX = 16;
  const FALLBACK_BOTTOM_OFFSET_PX = 16;
  const NOTICE_DURATION_MS = 5000;
  const REQUEST_TIMEOUT_MS = 20000;
  const CAPTURE_PIXEL_RATIO = 1; // CSS pixels keep tablet captures small before JPEG encoding.
  const MARKUP_COLOR = '#E4572E';
  // Convert these display-pixel sizes to capture pixels so preview and flattened marks agree.
  const MARKUP_STROKE_PX = 4;
  const MARKUP_TEXT_PX = 20;
  const ARROW_HEAD_PX = 16;
  const ARROW_HEAD_ANGLE = Math.PI / 6;
  const MIN_MARK_SIZE_PX = 3;
  const TEXT_INPUT_WIDTH_PX = 180;
  const TOUCH_TARGET_PX = 44;
  let marks = [];
  let activeMark;
  let activePointer;
  let textPoint;
  let selectedTool = 'circle';
  let libraryPromise;
  let capture;
  let sending = false;
  let noticeTimer;

  const host = document.createElement('div');
  host.id = 'dev-feedback';
  const shadow = host.attachShadow({ mode: 'open' });
  /* Isolated presentation.
   * Flow: floating launcher, native modal review, then a brief status notice.
   * Invariants: page CSS cannot recolor controls; text clears 4.5:1; all targets
   * are at least 44px; bronze stays on borders while forest/cream carry labels.
   * Tests: tablet screenshots and computed color checks in /tmp/pass26-test.mjs.
   * CSS dimensions below set spacing, readable previews, and touch target sizes.
   */
  shadow.innerHTML = `
    <style>
      :host { --surface:#FDFBF7; --ink:#46583F; --border:#8F6D32;
        font:16px/1.5 system-ui,sans-serif; color:var(--ink); }
      :host([data-dark]) { --surface:#1e302e; --ink:#f4efdc; }
      * { box-sizing:border-box; }
      [hidden] { display:none !important; }
      button,textarea,input { font:inherit; color:var(--ink); background:var(--surface);
        border:1px solid var(--border); border-radius:12px; }
      button { min-width:44px; min-height:44px; padding:10px 18px; cursor:pointer; }
      button:disabled { cursor:wait; }
      button:focus-visible,textarea:focus-visible,input:focus-visible { outline:2px solid var(--ink); outline-offset:3px; }
      #feedback-launcher { position:fixed; right:max(16px,env(safe-area-inset-right));
        bottom:var(--feedback-bottom,16px); z-index:2147483646; display:flex;
        align-items:center; gap:8px; box-shadow:0 3px 16px #0002; font-weight:600; }
      svg { width:20px; height:20px; stroke:currentColor; fill:none; stroke-width:1.8; }
      dialog { color:var(--ink); background:var(--surface); border:1px solid var(--border);
        border-radius:18px; padding:24px; width:min(560px,calc(100vw - 32px));
        max-height:calc(100dvh - 32px); overflow:auto; box-shadow:0 12px 48px #0004; }
      dialog::backdrop { background:#131e1e99; }
      h2 { font:1.5rem/1.2 Georgia,serif; margin:0 0 16px; }
      .annotation-tools { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px; }
      .annotation-tools button { flex:1; padding:10px; }
      .annotation-tools [aria-pressed="true"] { background:var(--ink); color:var(--surface); }
      #feedback-image-wrap { position:relative; width:min(100%,calc(38dvh * var(--capture-aspect,1)));
        margin:0 auto 16px; }
      #feedback-preview { display:block; width:100%; height:auto; outline:1px solid var(--border);
        border-radius:8px; }
      #feedback-annotation { position:absolute; inset:0; width:100%; height:100%;
        touch-action:none; cursor:crosshair; }
      #feedback-text { position:absolute; min-height:${TOUCH_TARGET_PX}px; padding:6px; border-radius:6px;
        font-size:${MARKUP_TEXT_PX}px; z-index:1; }
      label { display:block; margin-bottom:6px; }
      textarea { display:block; width:100%; min-height:112px; resize:vertical; padding:12px; }
      textarea::placeholder { color:var(--ink); opacity:1; }
      #feedback-error { margin:12px 0; }
      .actions { display:flex; flex-wrap:wrap; gap:12px; justify-content:flex-end; margin-top:16px; }
      #feedback-notice { position:fixed; right:16px; bottom:var(--feedback-bottom,16px);
        z-index:2147483647; max-width:calc(100vw - 32px); background:var(--surface);
        border:1px solid var(--border); border-radius:12px; padding:12px 16px;
        pointer-events:none; /* A success notice must not block another capture tap. */ }
    </style>
    <button id="feedback-launcher" type="button" aria-haspopup="dialog">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 4 5 5M4 20l5-1L20 8a2 2 0 0 0-5-5L4 14z"/></svg>
      <span>Feedback</span>
    </button>
    <dialog aria-labelledby="feedback-title">
      <form>
        <h2 id="feedback-title">Feedback for Luna</h2>
        <div class="annotation-tools" role="group" aria-label="Screenshot annotation">
          <button type="button" data-tool="circle" aria-pressed="true">Circle</button>
          <button type="button" data-tool="arrow" aria-pressed="false">Arrow</button>
          <button type="button" data-tool="text" aria-pressed="false">Text</button>
          <button type="button" id="feedback-undo">Undo</button>
          <button type="button" id="feedback-clear">Clear</button>
        </div>
        <div id="feedback-image-wrap">
          <img id="feedback-preview" alt="Screenshot of this screen">
          <canvas id="feedback-annotation" aria-label="Draw on the screenshot"></canvas>
          <input id="feedback-text" aria-label="Annotation text" placeholder="Type text" hidden>
        </div>
        <label for="feedback-note">Your note</label>
        <textarea id="feedback-note" placeholder="Write a note for Luna..."></textarea>
        <p id="feedback-error" role="alert" hidden></p>
        <div class="actions">
          <button id="feedback-cancel" type="button">Cancel</button>
          <button id="feedback-submit" type="submit">Submit</button>
        </div>
      </form>
    </dialog>
    <div id="feedback-notice" role="status" hidden></div>`;
  document.body.append(host);
  const launcher = shadow.getElementById('feedback-launcher');
  const dialog = shadow.querySelector('dialog');
  const preview = shadow.getElementById('feedback-preview');
  const imageWrap = shadow.getElementById('feedback-image-wrap');
  const annotation = shadow.getElementById('feedback-annotation');
  const textInput = shadow.getElementById('feedback-text');
  const toolButtons = [...shadow.querySelectorAll('[data-tool]')];
  const undo = shadow.getElementById('feedback-undo');
  const clear = shadow.getElementById('feedback-clear');
  const note = shadow.getElementById('feedback-note');
  const error = shadow.getElementById('feedback-error');
  const submit = shadow.getElementById('feedback-submit');
  const cancel = shadow.getElementById('feedback-cancel');
  const notice = shadow.getElementById('feedback-notice');

  /* Screenshot annotation.
   * Flow: map pointer positions to capture coordinates, retain marks, then redraw and flatten.
   * Invariants: canvas and image share one exact rectangle; touch never scrolls while drawing;
   * stored geometry survives display resizing; only the named warm red is used for markup.
   * Tests: /tmp/pass26-annotation-test.mjs proves pointer input and submitted JPEG pixels.
   */

  /* Return the backing-to-display ratio so strokes and type retain their visible weight. */
  function annotationScale() {
    return annotation.width / annotation.getBoundingClientRect().width;
  }

  /* Paint one stored mark in capture coordinates; the context already has the shared ink style. */
  function drawMark(context, mark, ratio) {
    if (mark.type === 'text') {
      context.font = `${MARKUP_TEXT_PX * ratio}px system-ui,sans-serif`;
      context.textBaseline = 'top';
      context.fillText(mark.text, mark.x, mark.y);
      return;
    }
    const dx = mark.endX - mark.x;
    const dy = mark.endY - mark.y;
    context.beginPath();
    if (mark.type === 'circle') {
      context.ellipse(mark.x + dx / 2, mark.y + dy / 2,
        Math.abs(dx / 2), Math.abs(dy / 2), 0, 0, Math.PI * 2);
    } else {
      context.moveTo(mark.x, mark.y);
      context.lineTo(mark.endX, mark.endY);
      const angle = Math.atan2(dy, dx);
      for (const side of [-1, 1]) {
        context.moveTo(mark.endX, mark.endY);
        context.lineTo(mark.endX - ARROW_HEAD_PX * ratio * Math.cos(angle + side * ARROW_HEAD_ANGLE),
          mark.endY - ARROW_HEAD_PX * ratio * Math.sin(angle + side * ARROW_HEAD_ANGLE));
      }
    }
    context.stroke();
  }

  /* Rebuild transparent pixels from geometry, including the unfinished drag preview. */
  function redrawAnnotations() {
    if (!capture || !annotation.getBoundingClientRect().width) return;
    const context = annotation.getContext('2d');
    const ratio = annotationScale();
    context.clearRect(0, 0, annotation.width, annotation.height);
    context.strokeStyle = context.fillStyle = MARKUP_COLOR;
    context.lineWidth = MARKUP_STROKE_PX * ratio;
    context.lineCap = context.lineJoin = 'round';
    for (const mark of marks) drawMark(context, mark, ratio);
    if (activeMark) drawMark(context, activeMark, ratio);
    undo.disabled = clear.disabled = sending || marks.length === 0;
    positionTextInput();
  }

  /* Convert a viewport pointer to capture pixels, clamping a captured drag to the image. */
  function annotationPoint(event) {
    const rect = annotation.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(annotation.width, (event.clientX - rect.left) * annotation.width / rect.width)),
      y: Math.max(0, Math.min(annotation.height, (event.clientY - rect.top) * annotation.height / rect.height))
    };
  }

  /* Keep the text editor inside the image while preserving the tapped point for the final text. */
  function positionTextInput() {
    if (!textPoint) return;
    const rect = annotation.getBoundingClientRect();
    const width = Math.min(TEXT_INPUT_WIDTH_PX, rect.width);
    textInput.style.width = `${width}px`;
    textInput.style.left = `${Math.min(textPoint.x / annotation.width * rect.width, rect.width - width)}px`;
    textInput.style.top = `${Math.max(0, Math.min(textPoint.y / annotation.height * rect.height,
      rect.height - TOUCH_TARGET_PX))}px`;
  }

  /* Commit nonempty text once; hiding before blur prevents duplicate marks. */
  function commitText() {
    if (!textPoint) return;
    const point = textPoint;
    textPoint = undefined;
    const text = textInput.value.trim();
    textInput.hidden = true;
    textInput.value = '';
    if (text) marks.push({ type: 'text', ...point, text });
    redrawAnnotations();
  }

  /* Begin a single mouse, pen, or touch gesture and retain it outside the image boundary. */
  function startAnnotation(event) {
    if (sending || activePointer !== undefined || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    commitText();
    const point = annotationPoint(event);
    if (selectedTool === 'text') {
      textPoint = point;
      textInput.hidden = false;
      positionTextInput();
      textInput.focus({ preventScroll: true });
      return;
    }
    activePointer = event.pointerId;
    activeMark = { type: selectedTool, ...point, endX: point.x, endY: point.y };
    annotation.setPointerCapture(event.pointerId);
  }

  /* Update only the active drag; other fingers cannot change its geometry. */
  function moveAnnotation(event) {
    if (event.pointerId !== activePointer) return;
    const point = annotationPoint(event);
    activeMark.endX = point.x;
    activeMark.endY = point.y;
    redrawAnnotations();
  }

  /* Retain a completed drag unless it was cancelled or too small to be intentional. */
  function finishAnnotation(event) {
    if (event.pointerId !== activePointer) return;
    moveAnnotation(event);
    const distance = Math.hypot(activeMark.endX - activeMark.x, activeMark.endY - activeMark.y);
    if (event.type === 'pointerup' && distance >= MIN_MARK_SIZE_PX * annotationScale()) marks.push(activeMark);
    activeMark = activePointer = undefined;
    if (annotation.hasPointerCapture(event.pointerId)) annotation.releasePointerCapture(event.pointerId);
    redrawAnnotations();
  }

  /* Discard the draft annotation state whenever its captured image is released or replaced. */
  function resetAnnotations() {
    marks = [];
    activeMark = activePointer = textPoint = undefined;
    textInput.hidden = true;
    textInput.value = '';
    selectedTool = 'circle';
    for (const button of toolButtons) button.setAttribute('aria-pressed', String(button.dataset.tool === selectedTool));
    redrawAnnotations();
  }

  /* Match the current app palette without writing the app's appearance settings. */
  function updateTheme() {
    host.toggleAttribute('data-dark', document.documentElement.dataset.theme === 'dark');
  }

  /* Keep the launcher above visible fixed bottom tabs; normal top tabs need no offset. */
  function updatePosition() {
    const nav = document.querySelector('nav.tabs');
    const rect = nav?.getBoundingClientRect();
    const isBottomNav = rect && rect.height > 0 && getComputedStyle(nav).position === 'fixed'
      && rect.bottom >= window.innerHeight;
    const offset = isBottomNav ? rect.height + EDGE_GAP_PX : FALLBACK_BOTTOM_OFFSET_PX;
    host.style.setProperty('--feedback-bottom', `${offset}px`);
  }

  /* Announce capture errors or success outside the sheet; text is never inserted as HTML. */
  function showNotice(message) {
    clearTimeout(noticeTimer);
    notice.textContent = message;
    notice.hidden = false;
    noticeTimer = setTimeout(/* Remove only the transient widget message. */() => {
      notice.hidden = true;
    }, NOTICE_DURATION_MS);
  }

  /* Return one shared lazy-load promise; remove failed tags so the next tap can retry. */
  function loadLibrary() {
    if (!libraryPromise) {
      libraryPromise = new Promise(/* Load only the committed same-origin UMD bundle. */(resolve, reject) => {
        const script = document.createElement('script');
        script.src = LIBRARY_URL;
        script.onload = /* Resolve only when the expected capture API exists. */() => {
          if (window.htmlToImage?.toCanvas) resolve(window.htmlToImage);
          else { script.remove(); reject(new Error('Capture library unavailable')); }
        };
        script.onerror = /* Leave no failed tag behind when the local bundle cannot load. */() => {
          script.remove();
          reject(new Error('Capture library unavailable'));
        };
        document.body.append(script);
      }).catch(/* Clear the cached failure so another tap can load again. */(failure) => {
        libraryPromise = undefined;
        throw failure;
      });
    }
    return libraryPromise;
  }

  /* Omit the widget and display:none subtrees; the app's unused wallpaper has no image source. */
  function includeInCapture(node) {
    return node !== host && (!(node instanceof Element) || getComputedStyle(node).display !== 'none');
  }

  /* Return a viewport canvas using library, the lazy UMD API; separate fixed/sticky layers preserve navigation placement. */
  async function captureViewport(library) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const layers = [];
    /* Remember positioned layers before cloning; fixed nodes have no space in normal page flow. */
    function includePageNode(node) {
      if (!includeInCapture(node)) return false;
      if (node instanceof Element) {
        const style = getComputedStyle(node);
        if (style.position === 'fixed' || style.position === 'sticky') {
          layers.push({ node, rect: node.getBoundingClientRect(), order: Number(style.zIndex) || 0 });
          return style.position !== 'fixed';
        }
      }
      return true;
    }
    const canvas = await library.toCanvas(document.body, {
      width, height, pixelRatio: CAPTURE_PIXEL_RATIO,
      backgroundColor: getComputedStyle(document.body).backgroundColor,
      filter: includePageNode,
      // Preserve the page's natural height while the SVG viewport clips the translated content.
      style: { height: `${Math.max(document.body.scrollHeight, height)}px`,
        transform: `translate(${-scrollX}px, ${-scrollY}px)`, transformOrigin: 'top left' }
    });
    const context = canvas.getContext('2d');
    layers.sort(/* Paint lower stacking levels first so bottom navigation keeps its normal priority. */(a, b) => a.order - b.order);
    for (const { node, rect } of layers) {
      if (!rect.width || !rect.height || rect.bottom <= 0 || rect.top >= height) continue;
      const layer = await library.toCanvas(node, {
        width: rect.width, height: rect.height, pixelRatio: CAPTURE_PIXEL_RATIO,
        filter: includeInCapture,
        // A standalone layer starts at its own origin; its measured rectangle restores placement below.
        style: { position: 'relative', top: '0', left: '0', right: 'auto', bottom: 'auto',
          margin: '0', transform: 'none' }
      });
      context.drawImage(layer, rect.left, rect.top, rect.width, rect.height);
    }
    return canvas;
  }

  /* Capture the visible CSS-pixel viewport before opening the sheet; never include this widget. */
  async function openReview() {
    launcher.disabled = true;
    launcher.hidden = true;
    notice.hidden = true;
    try {
      const library = await loadLibrary();
      capture = await captureViewport(library);
      preview.src = capture.toDataURL('image/png');
      await preview.decode();
      imageWrap.style.setProperty('--capture-aspect', capture.width / capture.height);
      annotation.width = capture.width;
      annotation.height = capture.height;
      resetAnnotations();
      note.value = '';
      error.hidden = true;
      dialog.showModal();
      redrawAnnotations();
    } catch (failure) {
      capture = undefined;
      showNotice('Could not capture this screen. Tap Feedback to retry.');
    } finally {
      launcher.disabled = false;
      launcher.hidden = dialog.open;
    }
  }

  /* Close only our sheet and release its image; the household page and storage are untouched. */
  function closeReview() {
    dialog.close();
  }

  /* Composite base and transparent markup at the same output size before encoding the width-capped JPEG. */
  function encodeScreenshot() {
    const scale = Math.min(1, MAX_SCREENSHOT_WIDTH / capture.width);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(capture.width * scale);
    canvas.height = Math.round(capture.height * scale);
    const context = canvas.getContext('2d');
    context.fillStyle = getComputedStyle(document.body).backgroundColor;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(capture, 0, 0, canvas.width, canvas.height);
    context.drawImage(annotation, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', JPEG_QUALITY);
  }

  /* Send the reviewed screenshot and note; event prevents navigation, and failures preserve the draft. */
  async function sendFeedback(event) {
    event.preventDefault();
    if (sending || !capture) return;
    commitText();
    sending = true;
    for (const button of toolButtons) button.disabled = true;
    undo.disabled = clear.disabled = true;
    submit.disabled = cancel.disabled = true;
    submit.textContent = 'Sending...';
    error.hidden = true;
    const controller = new AbortController();
    const timeout = setTimeout(/* Bound a stalled request so the same draft can be retried. */() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const payload = {
        note: note.value,
        page: `${location.pathname} | ${document.title}`,
        viewport: { w: window.innerWidth, h: window.innerHeight },
        screenshot: encodeScreenshot()
      };
      if (document.documentElement.dataset.theme) payload.theme = document.documentElement.dataset.theme;
      const response = await fetch(FEEDBACK_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload), signal: controller.signal, credentials: 'omit'
      });
      if (!response.ok) throw new Error('Feedback request failed');
      closeReview();
      showNotice('Got it. Sent to Luna.');
    } catch (failure) {
      error.textContent = 'Could not send. Please tap Submit to retry.';
      error.hidden = false;
    } finally {
      clearTimeout(timeout);
      sending = false;
      for (const button of toolButtons) button.disabled = false;
      redrawAnnotations();
      submit.disabled = cancel.disabled = false;
      submit.textContent = 'Submit';
    }
  }

  /* Wiring and observers.
   * Flow: keep theme and tab clearance current, then handle capture, review, and dismissal.
   * Invariants: listeners exist only in the dev branch; Escape cannot interrupt an active send.
   * Tests: /tmp/pass26-test.mjs covers Cancel, Escape, resizing, retry, and successful closure.
   */
  annotation.addEventListener('pointerdown', startAnnotation);
  annotation.addEventListener('pointermove', moveAnnotation);
  annotation.addEventListener('pointerup', finishAnnotation);
  annotation.addEventListener('pointercancel', finishAnnotation);
  textInput.addEventListener('blur', commitText);
  textInput.addEventListener('keydown', /* Enter confirms text without submitting the sheet; Escape abandons just this input. */(event) => {
    if (event.key === 'Enter') { event.preventDefault(); commitText(); }
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      textPoint = undefined;
      textInput.hidden = true;
      textInput.value = '';
    }
  });
  for (const button of toolButtons) {
    button.addEventListener('click', /* Preserve any typed text before changing the active drawing tool. */() => {
      commitText();
      selectedTool = button.dataset.tool;
      for (const tool of toolButtons) tool.setAttribute('aria-pressed', String(tool === button));
    });
  }
  undo.addEventListener('click', /* Rebuild from all but the most recently retained mark. */() => {
    commitText();
    marks.pop();
    redrawAnnotations();
  });
  clear.addEventListener('click', /* Clear geometry and pixels together so a resize cannot restore removed marks. */() => {
    marks = [];
    redrawAnnotations();
  });
  new ResizeObserver(redrawAnnotations).observe(imageWrap);
  launcher.addEventListener('click', openReview);
  cancel.addEventListener('click', closeReview);
  shadow.querySelector('form').addEventListener('submit', sendFeedback);
  dialog.addEventListener('cancel', /* Retain the active request and draft until its outcome is known. */(event) => {
    if (sending) event.preventDefault();
  });
  dialog.addEventListener('close', /* Release only widget state and restore the launcher's keyboard focus. */() => {
    resetAnnotations();
    capture = undefined;
    preview.removeAttribute('src');
    note.value = '';
    launcher.hidden = false;
    launcher.focus({ preventScroll: true });
  });
  new MutationObserver(updateTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const nav = document.querySelector('nav.tabs');
  if (nav) new ResizeObserver(updatePosition).observe(nav);
  window.addEventListener('resize', updatePosition);
  updateTheme();
  updatePosition();
}
