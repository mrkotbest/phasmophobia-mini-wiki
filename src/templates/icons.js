function icon(shape) {
  return `<svg viewBox="0 0 16 16" aria-hidden="true">${shape}</svg>`;
}

export const icons = {
  previous: icon('<path d="M10 3 5 8l5 5"/>'),
  next: icon('<path d="m6 3 5 5-5 5"/>'),
  close: icon('<path d="m3.5 3.5 9 9m0-9-9 9"/>'),
  flashlight: icon('<path transform="rotate(45 8 8)" d="M4.5 4.5h7v1.8l-2 2.2V14a.8.8 0 0 1-.8.8H7.3a.8.8 0 0 1-.8-.8V8.5l-2-2.2zM8 10.2v1.3M8 .8v1.5M4.3 1.2l.7 1.2M11.7 1.2 11 2.4"/>')
};
