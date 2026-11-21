function isBackdropClick(event: MouseEvent, dialog: HTMLDialogElement): boolean {
  if (event.target !== dialog) return false;
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  const { clientX, clientY } = event;
  return clientX < left || clientX >= right || clientY < top || clientY >= bottom;
}

export function initProjectDetails(): void {
  if (typeof HTMLDialogElement === 'undefined') return;
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-project-details]');

  for (const button of buttons) {
    const dialog = document.getElementById(button.getAttribute('aria-controls') ?? '');
    if (!(dialog instanceof HTMLDialogElement) || typeof dialog.showModal !== 'function') continue;

    let startedOnBackdrop = false;
    dialog.addEventListener('pointerdown', (event) => {
      startedOnBackdrop = isBackdropClick(event, dialog);
    });
    dialog.addEventListener('click', (event) => {
      if (startedOnBackdrop && isBackdropClick(event, dialog)) dialog.close();
    });
    button.addEventListener('click', () => dialog.showModal());
    dialog.addEventListener('close', () => {
      startedOnBackdrop = false;
      button.focus({ preventScroll: true });
    });
    button.hidden = false;
    const source = button.parentElement?.querySelector<HTMLElement>('[data-source-fallback]');
    if (source) source.hidden = true;
  }
}
