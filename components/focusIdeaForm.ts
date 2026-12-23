// Shared behavior for every "request a demo" / "tell us your idea" link.
// The anchor href jumps to the #ideas section (snap-scroll handles it), then
// keyboard focus moves into the first form field without a second scroll.
export function focusIdeaForm() {
  window.setTimeout(() => {
    const field = document.getElementById('idea-name')
    if (field instanceof HTMLElement) {
      field.focus({ preventScroll: true })
    }
  }, 200)
}