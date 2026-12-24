/**
 * Move keyboard focus into the form after its link has scrolled there. Skipped
 * on touch screens, where focusing would pop the keyboard over the form.
 */
export function focusIdeaForm() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  window.setTimeout(() => {
    document.getElementById('idea-name')?.focus({ preventScroll: true })
  }, 700)
}
