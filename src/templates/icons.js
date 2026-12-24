function icon(shape) {
  return `<svg viewBox="0 0 16 16" aria-hidden="true">${shape}</svg>`;
}

export const icons = {
  previous: icon('<path d="M10 3 5 8l5 5"/>'),
  next: icon('<path d="m6 3 5 5-5 5"/>'),
  close: icon('<path d="m3.5 3.5 9 9m0-9-9 9"/>'),
  flashlight: icon('<path transform="rotate(45 8 8)" d="M4.5 4.500h7v1.800l-2 2.200V14a.8.8 0 0 1-.8.8H7.300a.8.8 0 0 1-.8-.8V8.500l-2-2.200zM8 10.200v1.300M8 .8v1.500M4.300 1.200l.7 1.200M11.700 1.200 11 2.400"/>')
};
