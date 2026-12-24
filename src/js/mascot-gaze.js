/* Where the ghost looks: at the pointer, around when bored, nowhere when dozing.
   A look is a pair from -1 to 1, times are in seconds */

export function createGaze(element, reducedMotion) {
  const fullTurnDistance = 260;
  const secondsToBore = 3;
  const secondsToDoze = 25;
  const ahead = { x: 0, y: 0 };
  const look = { x: 0, y: 0 };
  let pointer = null;
  let glance = ahead;
  let glanceStart = 4;
  let glanceEnd = 0;
  let lastMove = 0;
  let drowsiness = 0;

  function lookAtPointer() {
    if (!pointer)
      return ahead;

    const box = element.getBoundingClientRect();
    const x = pointer.x - box.left - box.width / 2;
    const y = pointer.y - box.top - box.height / 2;
    const reach = Math.max(fullTurnDistance, Math.hypot(x, y));

    return { x: x / reach, y: y / reach };
  }

  function isDozing(now) {
    return now - lastMove > secondsToDoze;
  }

  function chooseTarget(now) {
    if (isDozing(now))
      return ahead;

    if (!reducedMotion.matches && now > glanceStart && now - lastMove > secondsToBore) {
      glance = { x: Math.random() * 1.6 - 0.8, y: Math.random() * 0.8 - 0.4 };
      glanceEnd = now + 0.8 + Math.random();
      glanceStart = glanceEnd + 2 + Math.random() * 4;
    }

    return now < glanceEnd ? glance : lookAtPointer();
  }

  function approach(value, target, amount) {
    return value + (target - value) * (1 - Math.exp(-amount));
  }

  function update(now, passed) {
    const target = chooseTarget(now);
    look.x = approach(look.x, target.x, passed * 7);
    look.y = approach(look.y, target.y, passed * 7);
    drowsiness = isDozing(now) ? approach(drowsiness, 1, passed) : approach(drowsiness, 0, passed * 12);
  }

  function wake(now) {
    lastMove = now;
    glanceEnd = 0;
  }

  function follow(event) {
    pointer = event;
  }

  return {
    look,
    follow,
    update,
    wake,
    isDozing,
    get drowsiness() { return drowsiness; }
  };
}
