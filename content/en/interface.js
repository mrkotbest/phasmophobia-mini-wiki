/* Texts that are already in the page when it opens */
export const page = {
  subtitle: 'Mini-Wiki',
  description: 'Phasmophobia ghosts, items and hunt timers',
  author: 'Author',
  coauthor: 'Co-author',
  source: 'Source',
  sourceDate: 'December 2026',
  withoutScripts: 'This is a preview: tabs, search and timers do not work here. Open the mini-wiki in a browser.',
  home: 'Home',
  touchGhost: 'Poke the ghost',
  toHome: 'Go to the home page',
  sections: 'Sections',
  language: 'Language',
  search: 'Search…',
  searchLabel: 'Search the mini-wiki',
  searchHint: 'Press /',
  flashlight: 'Flashlight',
  tabs: { basics: 'Basics', ghosts: 'Ghosts', hunt: 'Hunt', items: 'Items', cursed: 'Cursed' },
  basics: {
    lead: 'This is an ordinary ghost. Each ghost’s entry lists only what sets it apart.',
    rules: [
      { title: 'Hunt threshold', text: 'The average team sanity at which the ghost can start hunting. Usually 50%.' },
      { title: 'Hunt speed', text: '1.7 m/s. The ghost gradually speeds up while it can see a player. Under a Blood Moon every ghost is 15% faster.' },
      { title: 'What attracts it', text: 'During a hunt it hears voices within 9 m and senses active electronics in your hands within 7.5 m.' },
      { title: 'Interference', text: 'During a hunt electronics flicker within 10 m of the ghost, and its footsteps are heard within 20 m.' },
      { title: 'Voice commands', text: 'The ghost hears your microphone. Within 5 m on the same floor you can ask it to show itself, speak or give a sign, throw something, open or close a door, turn something on or off. The chance is 21% when playing alone and 11% in a team. You can try again after 60 seconds.' },
      { title: 'Time between hunts', text: 'At least 25 seconds.' },
      { title: 'Evidence', text: 'Three per ghost. Nightmare shows two, Insanity shows one.' }
    ]
  },
  results: {
    title: 'Search results',
    named: 'Found',
    mentioned: 'Mentioned in entries',
    nothing: 'Nothing found. Try something shorter, such as “salt” or “scream”.'
  },
  evidence: { emf: 'EMF 5', dots: 'DOTS', uv: 'UV', freezing: 'Freezing', orb: 'Orb', writing: 'Writing', radio: 'Spirit Box' },
  views: { title: 'View', tiles: 'Cards', table: 'Table', compare: 'Compare' },
  ghosts: {
    evidence: 'Evidence',
    reset: 'Clear evidence',
    ghost: 'Ghost',
    threshold: 'Hunt threshold',
    compareHint: 'Shared details are dimmed, differences stand out.',
    ordinarySpeed: '1.7 m/s, up to 2.8 in a chase',
    first: 'First ghost',
    second: 'Second ghost',
    key: '★ — always available, even when the game gives only one or two pieces of evidence.'
  },
  hunt: {
    timers: 'Timers',
    beep: 'Beep at every stage',
    start: 'Start',
    stop: 'Stop',
    speed: 'Speed by footsteps',
    difficulty: 'Difficulty',
    difficulties: {
      amateur: 'Amateur',
      intermediate: 'Intermediate',
      professional: 'Professional',
      nightmare: 'Nightmare',
      insanity: 'Insanity',
      apocalypse: 'Apocalypse',
      custom: 'Custom'
    },
    pace: 'Ghost speed',
    sight: 'Whether the ghost can see a player',
    unseen: 'Hasn’t seen you yet',
    chase: 'Chasing or just chased',
    bloodMoon: 'Blood Moon, +15%',
    key: 'Press',
    restart: 'Start over'
  },
  timers: {
    smudged: {
      title: 'The ghost can’t start a hunt',
      short: 'No hunt',
      note: 'You lit incense near the ghost, during a hunt or outside one.',
      stages: ['No ghost can hunt', 'Demon can', 'All but Spirit can', 'Spirit can too']
    },
    blinded: {
      title: 'The ghost can’t see you',
      short: 'Blinded',
      note: 'You lit incense during a hunt. The first timer starts with it.',
      stages: ['Can’t see or kill you', 'Enraged Gallu can see', 'Most ghosts can see', 'Weakened Gallu can see', 'Moroi can see too']
    },
    cooldown: {
      title: 'Time between hunts',
      short: 'Cooldown',
      note: 'A hunt ended or a crucifix burned.',
      stages: ['No ghost can hunt', 'Demon can', 'All ghosts can']
    }
  },
  itemGroups: {
    evidence: 'Evidence',
    protection: 'Protection',
    search: 'Tracking and recording',
    support: 'Utility'
  },
  cursed: {
    title: 'Cursed possessions',
    leads: [
      'Each map has one random possession out of seven; on Insanity there are none by default. They help, but they drain sanity and can trigger a <strong>cursed hunt</strong>. It starts at any sanity and lasts 20 seconds longer than an ordinary one, and so does every hunt after it. Only an unused tier III crucifix can prevent it.',
      '<strong>Before using one:</strong> find a hiding spot and have incense ready.'
    ]
  },
  dossier: {
    title: 'Entry',
    close: 'Close',
    kinds: { ghost: 'Ghost', item: 'Item', cursed: 'Cursed possession' },
    always: 'Always available, even with reduced evidence',
    fake: '+ false orb',
    hunt: 'Hunts',
    traits: 'Traits',
    signs: 'How to identify',
    purpose: 'Purpose',
    price: 'Price',
    usage: 'How to use',
    notes: {
      survive: 'How to survive',
      confuse: 'Easily confused',
      important: 'Important',
      careful: 'Careful',
      exceptions: 'Exceptions',
      huntStarts: 'A hunt starts if'
    }
  }
};

/* Texts the scripts show later. Words in braces are replaced with values */
export const messages = {
  previous: 'Previous entry',
  next: 'Next entry',
  place: '{index} of {total}',
  marks: { '': 'not marked', yes: 'found', no: 'ruled out' },
  fitting: 'Matching:',
  /* The forms a number asks for in this language */
  ghosts: { one: '{count} ghost', other: '{count} ghosts' },
  noneFits: 'No ghost matches. Check your marks',
  comparison: 'Comparison',
  huntSpeed: 'Hunt speed',
  mentionedIn: 'Mention',
  soundUnsupported: 'Sound unavailable: you are offline, the wiki did not answer or the browser does not support this format.',
  soundFailed: 'The sound could not be played.',
  speeds: 'Ghost speed, m/s',
  speedFits: 'Matching the speed: {found} of {count}',
  speedOfChase: 'A ghost moves this fast only during a chase or soon after: switch to “Chasing or just chased”',
  speedFitsNone: 'No ghost matches. Try measuring again',
  metresPerSecond: '{speed} m/s',
  tap: 'Tap',
  tapEveryStep: 'on every footstep',
  tapsLeft: '{count} more needed',
  tempo: '{tempo} steps per minute'
};
