/* Listeners: a module tells about its changes without knowing who needs them */

export function createListeners() {
  const listeners = [];

  return {
    add(listener) { listeners.push(listener); },
    notify() {
      for (const listener of listeners) {
        listener();
      }
    }
  };
}
