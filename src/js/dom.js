export function byId(id) {
  return document.getElementById(id);
}

export function all(selector, root = document) {
  return [...root.querySelectorAll(selector)];
}

export function make(tag, className = '', text = '') {
  const element = document.createElement(tag);
  if (className)
    element.className = className;
  element.textContent = text;

  return element;
}

export function put(element, text) {
  if (element.textContent !== text)
    element.textContent = text;
}

export function hasModifier(event) {
  return event.ctrlKey || event.altKey || event.metaKey;
}

export function press(buttons, pressed) {
  for (const button of buttons) {
    button.setAttribute('aria-pressed', button === pressed);
  }
}
