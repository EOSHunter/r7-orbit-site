// Test only context creation, on demand. No renderer information, storage or network requests.
export function hasWebGL(doc: Document): boolean {
  let gl: WebGL2RenderingContext | null;
  try {
    gl = doc.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
  if (!gl) return false;
  try {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    // Releasing the throwaway context is optional. Creation already succeeded.
  }
  return true;
}

export function checkWebGL(help: HTMLDetailsElement): boolean {
  if (!hasWebGL(help.ownerDocument)) {
    showWebGLHelp(help);
    return false;
  }
  const summary = help.querySelector('summary')!;
  if (summary.classList.contains('is-warning')) {
    summary.classList.remove('op-message', 'is-warning');
    help.open = false;
  }
  return true;
}

export function showWebGLHelp(help: HTMLDetailsElement) {
  const summary = help.querySelector('summary')!;
  summary.classList.add('op-message', 'is-warning');
  help.open = true;
  const dialog = help.closest<HTMLDialogElement>('[data-webgl-dialog]');
  if (dialog) {
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  summary.focus({ preventScroll: true });
  if (!dialog) help.scrollIntoView({ block: 'start', behavior: 'instant' });
}
