/**
 * Opens a modal <dialog> with focus on the dialog itself, not its first button. showModal()
 * focuses the first button (here, a close ✕), and Safari treats that as keyboard focus even after
 * a tap, so a focus ring showed around it on touch screens. The dialog needs tabIndex={-1}; Tab
 * still reaches the buttons.
 */
export function showModalWithoutRing(dialog: HTMLDialogElement | null) {
  if (!dialog) return;
  dialog.showModal();
  dialog.focus();
}
