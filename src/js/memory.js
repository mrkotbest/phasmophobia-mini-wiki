/* Memory: marks and settings outlive the page */

export function createMemory() {
  /* The storage is shared with the other pages of the same site */
  const prefix = 'phasmophobia-';

  return {
    load(name) {
      try {
        return JSON.parse(localStorage.getItem(prefix + name));
      }
      catch (error) {
        console.warn('Memory is not readable, defaults are used', error);

        return null;
      }
    },
    save(name, value) {
      try {
        localStorage.setItem(prefix + name, JSON.stringify(value));
      }
      catch (error) {
        console.warn('Memory is not writable, the choice lasts until the page is closed', error);
      }
    }
  };
}
