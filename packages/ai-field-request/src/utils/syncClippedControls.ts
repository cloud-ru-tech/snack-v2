const FOCUSABLE_SELECTOR =
  'a[href], area[href], button, input, select, textarea, summary, iframe, [tabindex], [contenteditable], audio[controls], video[controls]';

export function syncClippedControls(content: HTMLElement, managedControls: Set<HTMLElement>): void {
  const clippedControls = new Set<HTMLElement>();

  if (content.scrollHeight > content.clientHeight) {
    const bottom = content.getBoundingClientRect().bottom;

    for (const control of content.querySelectorAll(FOCUSABLE_SELECTOR)) {
      if (!(control instanceof HTMLElement)) {
        continue;
      }

      const rect = control.getBoundingClientRect();
      if (rect.height > 0 && rect.top >= bottom) {
        clippedControls.add(control);
      }
    }
  }

  for (const control of managedControls) {
    if (!clippedControls.has(control)) {
      control.inert = false;
      managedControls.delete(control);
    }
  }

  for (const control of clippedControls) {
    if (!control.inert) {
      control.inert = true;
      managedControls.add(control);
    }
  }
}
