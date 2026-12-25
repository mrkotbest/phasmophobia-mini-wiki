export const ghosts = {
  aswang: {
    name: 'Aswang',
    hunt: '50%',
    huntDetails: 'at 50%',
    speed: '1.53 m/s, up to 2.53 in a chase',
    traits: [
      'Starts slowly (1.53 m/s) but speeds up faster than any other ghost in a chase.',
      'Can’t kill in a proper hiding spot (closet, locker): if it finds a player there, the hunt ends at once.',
      'At the start of the next hunt it heads straight for the player it found.'
    ],
    signs: [
      'It reached an occupied hiding spot and the hunt was cut short.',
      'Its base speed stays the same from hunt to hunt. If it went up, it’s not an Aswang.'
    ],
    notes: {
      survive: 'hide in a closet. You don’t need a new spot: even if it found you, the same one still works. Just be hidden when the next hunt starts.'
    }
  },
  banshee: {
    name: 'Banshee',
    hunt: '50% (target’s sanity)',
    huntDetails: 'at 50%, judged by its target’s sanity instead of the team average',
    traits: [
      'Picks one player and hunts only them. It ignores everyone else while the target is in the building.',
      'Outside hunts it often walks to its target. This is not a teleport and leaves no EMF.',
      'Sings during ghost events more often than others.',
      'Always female.'
    ],
    signs: [
      'A unique scream in the parabolic microphone or sound recorder (33% chance per sound).',
      'During a hunt it passes through a player without killing them.',
      'A male name or model means it’s not a Banshee.'
    ],
    sounds: [
      { title: 'Hear the scream', tracks: 'Scream' },
      { title: 'For comparison', tracks: ['ordinary ghost groan', 'singing during an event'] }
    ],
    notes: { survive: 'the target should keep their sanity above 50%. If they leave the building with less, the Banshee hunts everyone.' }
  },
  'the-twins': {
    name: 'The Twins',
    hunt: '50%',
    huntDetails: 'at 50%',
    speed: '1.5 or 1.9 m/s, up to 2.6 or 3 in a chase',
    traits: [
      'They interact both nearby and far away, sometimes almost at the same time.',
      'A hunt is either slow (1.5 m/s) or fast (1.9 m/s). Before a fast one they should teleport to their last distant interaction, but because of a bug they currently stay in place.'
    ],
    signs: [
      'Two interactions in different places less than 2 seconds apart.',
      'The speed changes from hunt to hunt.',
      'During a hunt objects fly or doors move far from the ghost.',
      'A hunt without a cursed possession started right next to an intact crucifix.'
    ],
    notes: { confuse: 'an <a href="#obambo">Obambo</a> has similar speeds but can switch in the middle of a hunt.' }
  },
  gallu: {
    name: 'Gallu',
    hunt: '50% / 60% enraged / 40% weakened',
    huntDetails: 'at 50%, at 60% when enraged, at 40% when weakened',
    speed: '1.7 m/s, 1.96 enraged, 1.36 weakened; up to 3.2 in a chase',
    traits: [
      'Protection angers it: a crucifix, incense or salt enrages it, or returns it to normal if it was weakened.',
      'After hunting while enraged it becomes weakened.'
    ],
    signs: [
      'It stepped in salt once but left the next piles alone: it ignores salt while enraged.',
      'It became noticeably faster after incense or a crucifix.'
    ],
    table: {
      head: ['State', 'Speed', 'Crucifix range', 'Blinded by incense'],
      rows: [
        ['Normal', '1.7 m/s', 'normal', '5 s'],
        ['Enraged', '1.96 m/s', '−2 m', '4 s'],
        ['Weakened', '1.36 m/s', '+1 m', '6 s']
      ]
    },
    notes: {
      confuse: 'a <a href="#wraith">Wraith</a> never steps in salt at all.',
      survive: 'hide right after using incense in a hunt, because it will be faster afterwards.'
    }
  },
  goryo: {
    name: 'Goryo',
    hunt: '50%',
    huntDetails: 'at 50%',
    traits: [
      'Its DOTS silhouette is visible only through a video camera and only when nobody is in the room.',
      'Doesn’t wander far and never changes its favourite room.'
    ],
    signs: [
      'Set up a projector and a camera, leave the room and watch the screen.',
      'If you see the silhouette with your own eyes, it’s not a Goryo.',
      'If the ghost changed rooms, it’s not a Goryo.',
      'You wished for sanity on the Monkey Paw and the ghost didn’t change rooms: only a Goryo stays.'
    ]
  },
  dayan: {
    name: 'Dayan',
    hunt: '50% / 65% if you move nearby / 45% if you stand still nearby',
    huntDetails: 'at 50%. At 65% if a player within 10 m is moving, at 45% if they are standing still',
    speed: '1.7 m/s, up to 2.8 in a chase; 2.25 near a moving player, 1.2 near a still one',
    traits: [
      'During a hunt it reacts to the nearest player within 10 m: 2.25 m/s if they move, 1.2 m/s if they stand still.',
      'Always female.'
    ],
    signs: [
      'Freeze near it during a hunt and its footsteps slow down sharply. Move and they speed up.',
      'A male name or model means it’s not a Dayan.'
    ],
    notes: { survive: 'hide and don’t move. If it’s already chasing you, don’t stop: use incense to break away.' }
  },
  deildegast: {
    name: 'Deildegast',
    hunt: '50%',
    huntDetails: 'at 50%',
    speed: '3 to 0.4 m/s, depending on touched objects; doesn’t speed up',
    traits: [
      'Starts at 3 m/s and loses 0.1 m/s for every new object players touch (down to 0.4 m/s).',
      'Props, light switches, taps and the fuse box all count. Doors, equipment and cursed possessions don’t.',
      'The count resets after a hunt or a burned crucifix.',
      'Doesn’t speed up in a chase.'
    ],
    signs: ['Touch 20–25 different objects before a hunt: the ghost becomes very slow.'],
    notes: { survive: 'touch about 15 objects between hunts. Dead players can help too.' }
  },
  demon: {
    name: 'Demon',
    hunt: '70%, occasionally any',
    huntDetails: 'at 70%, occasionally at any sanity',
    traits: [
      'Can start a new hunt just 20 seconds after the last one; other ghosts need 25.',
      'Incense holds it back for 60 seconds instead of 90.',
      'A crucifix works at 1.5 times the range.'
    ],
    signs: [
      'A very early hunt without a cursed possession.',
      'It hunted again sooner than other ghosts can.'
    ],
    notes: { survive: 'take a crucifix to the ghost room right away.' }
  },
  deogen: {
    name: 'Deogen',
    hunt: '40%',
    huntDetails: 'at 40%',
    speed: '3 m/s from afar, 0.4 up close; doesn’t speed up',
    traits: [
      'Always knows where you are during a hunt. Hiding is useless.',
      'Rushes from afar (3 m/s) but almost stops up close (0.4 m/s).',
      'Stays visible longer than others during a hunt.'
    ],
    signs: [
      'It rushes straight at a player and slows down sharply when close.',
      'Heavy breathing in the spirit box if you stand within 1 m (33% chance).'
    ],
    sounds: [
      { title: 'Listen', tracks: ['Deogen’s breathing'] }
    ],
    notes: { survive: 'don’t hide. Walk in circles around furniture and avoid dead ends.' }
  },
  jinn: {
    name: 'Jinn',
    hunt: '50%',
    huntDetails: 'at 50%',
    speed: '1.7 m/s, up to 2.8 in a chase; 2.5 if it sees a player beyond 3 m with the fuse box on',
    traits: [
      'With the fuse box on, it runs at 2.5 m/s when it sees a player more than 3 m away.',
      'With the fuse box on, it can drain 25% sanity from a nearby player at once.',
      'Never turns the fuse box off itself (but can trip it by turning on too many lights).'
    ],
    signs: [
      'It saw you from afar and dashed at once, then slowed down when close.',
      'EMF at the fuse box even though it was never turned off.',
      'Sanity dropped by 25% at once.'
    ],
    notes: {
      confuse: 'a <a href="#revenant">Revenant</a> crawls when it has no target, while a Jinn walks at normal speed.',
      survive: 'turn the fuse box off and it loses its abilities.'
    }
  },
  spirit: {
    name: 'Spirit',
    hunt: '50%',
    huntDetails: 'at 50%',
    traits: ['Incense holds it back for 180 seconds instead of 90. It has no other differences.'],
    signs: ['Below 50% sanity, use incense near the ghost and time it. A hunt 1–3 minutes later (not from a cursed possession) means it’s not a Spirit. Sooner than that, the incense missed.']
  },
  yokai: {
    name: 'Yokai',
    hunt: '50% / 80% when talking in its room',
    huntDetails: 'at 50%, at 80% if someone talks in its room',
    traits: [
      'Talking in its room angers it and raises its activity.',
      'During a hunt it hears voices and electronics only within 2.5 m.'
    ],
    signs: [
      'An early hunt while people were talking in its room.',
      'During a hunt, talk or turn on a device a few metres away, out of its sight: it will walk past.'
    ],
    notes: { survive: 'stay quiet in the ghost room.' }
  },
  kormos: {
    name: 'Kormos',
    hunt: '50% / 70% when running in its room',
    huntDetails: 'at 50%, at 70% if someone runs in its room',
    speed: '1.7 m/s, 2.2 towards a sound; up to 3.65 in a chase',
    traits: [
      'Almost blind: it sees only moving players within 5 m.',
      'Hears footsteps: running within 30 m, walking within 15 m, crouch-walking within 10 m. It can’t hear other floors.',
      'Moves 1.3 times faster towards a sound.',
      'Its only ghost events are standing and singing.'
    ],
    signs: [
      'Stand still in the open: it won’t notice you.',
      'If it chased you during a ghost event or flew at you as a ball of mist, it’s not a Kormos.'
    ],
    sounds: [
      { title: 'Hear the singing', tracks: ['female', 'male'] }
    ],
    notes: {
      confuse: '<a href="#the-mimic">The Mimic</a> shows the same evidence. Check for freezing temperatures: if present, it’s The Mimic.',
      survive: 'freeze in a corner away from its path. Never run.'
    }
  },
  mare: {
    name: 'Mare',
    hunt: '60% in the dark / 40% in the light',
    huntDetails: 'at 60% in a dark room, at 40% in a lit one',
    traits: [
      'Never turns lights on, but often turns them off and breaks bulbs.',
      'Tends to leave lit rooms.'
    ],
    signs: ['A light repeatedly goes out the very second you turn it on.', 'If the ghost turned a light on, it’s not a Mare.'],
    notes: { survive: 'keep the lights on in its room.' }
  },
  'the-mimic': {
    name: 'The Mimic',
    hunt: 'same as the ghost it copies',
    huntDetails: 'same as the ghost it copies',
    speed: 'same as the ghost it copies',
    traits: [
      'Copies other ghosts’ behaviour and switches roles every 0.5–2 minutes.',
      'Shows ghost orbs on any difficulty, even when no evidence is given.'
    ],
    signs: [
      'One piece of evidence too many, and the extra one is the orb.',
      'It acts like different ghosts at different times.',
      'It behaves like one ghost, but the evidence doesn’t fit.',
      'Easily mistaken for a <a href="#hantu">Hantu</a>, <a href="#kormos">Kormos</a> or <a href="#onryo">Onryo</a>, whose orb is real. Check for one more piece of evidence.'
    ],
    notes: { important: 'don’t mark the orb in the in-game journal, or The Mimic will disappear from the list.' }
  },
  wraith: {
    name: 'Wraith',
    hunt: '50%',
    huntDetails: 'at 50%',
    traits: [
      'Never steps in salt. Black salt (tier III) has no effect on it.',
      'Outside hunts it teleports to a random player and leaves EMF at their feet.'
    ],
    signs: [
      'It walked through salt and left no footprint.',
      'EMF 2 or 5 out of nowhere, far from the ghost room.'
    ],
    notes: {
      confuse: 'an enraged <a href="#gallu">Gallu</a> doesn’t disturb salt either. A <a href="#phantom">Phantom</a> leaves EMF at head height, not at your feet.'
    }
  },
  moroi: {
    name: 'Moroi',
    hunt: '50%',
    huntDetails: 'at 50%',
    speed: '1.5 to 2.25 m/s, faster at lower sanity; up to 3.7 in a chase',
    traits: [
      'The lower the team’s sanity, the faster it is: from 1.5 m/s (45% or more) to 2.25 m/s (below 5%). It also speeds up in a chase.',
      'Curses players through the spirit box, parabolic microphone and sound recorder: sanity drains twice as fast, and light doesn’t help.',
      'Incense blinds it for 7 seconds instead of 5.'
    ],
    signs: [
      'It gets faster with every hunt as sanity falls.',
      'Sanity drains quickly after a spirit box response.'
    ],
    notes: {
      survive: 'take sanity medication: it lifts the curse. Put the spirit box away after the first response.'
    }
  },
  myling: {
    name: 'Myling',
    hunt: '50%',
    huntDetails: 'at 50%',
    traits: [
      'During a hunt its footsteps and voice are heard only within 12 m instead of 20.',
      'Outside hunts it is heard in the parabolic microphone and sound recorder more often than others.'
    ],
    signs: [
      'Drop a lit flashlight near your hiding spot: it’s already flickering, but you can hardly hear footsteps.',
      'Two sounds in the recorder less than 80 seconds apart, without a voice command in between.'
    ]
  },
  obake: {
    name: 'Obake',
    hunt: '50%',
    huntDetails: 'at 50%',
    traits: [
      'Leaves no fingerprints 25% of the time.',
      'Sometimes leaves a special print.',
      'Can halve the remaining time of all prints.',
      'Briefly changes its model during a hunt.'
    ],
    signs: [
      'A special print: six fingers instead of five, or two on a light switch instead of one.',
      'Its model briefly changed during a hunt. A camera makes this easier to spot: a label appears on the screen.',
      'It left a print on one door but not on another.'
    ]
  },
  obambo: {
    name: 'Obambo',
    hunt: '10% calm / 65% aggressive',
    huntDetails: 'at 10% in the calm phase, at 65% in the aggressive one',
    speed: '1.45 m/s calm, 1.96 aggressive; up to 3.2 in a chase',
    traits: [
      'Starts calm, changes phase a minute after you enter, then every 2 minutes.',
      'Calm: 1.45 m/s. Aggressive: 1.96 m/s and interacts often.',
      'A hunt started while aggressive is 20% shorter.'
    ],
    signs: ['Clear phases: busy, then quiet.', 'It changed speed in the middle of a hunt for no reason.'],
    notes: {
      confuse: '<a href="#the-twins">The Twins</a> never change speed during a hunt. A <a href="#thaye">Thaye</a> only gets slower and doesn’t speed up in a chase.'
    }
  },
  oni: {
    name: 'Oni',
    hunt: '50%',
    huntDetails: 'at 50%',
    traits: [
      'More active when players are nearby.',
      'Outside hunts it shows its full form more often. If it reaches you then, you lose 20% sanity instead of 10%.'
    ],
    signs: [
      'It stays visible longer than others during a hunt: about 60% of the time instead of 30%.',
      'If it flew at you as a hissing ball of mist, it’s not an Oni.'
    ]
  },
  onryo: {
    name: 'Onryo',
    hunt: '60% / 40% near a flame / any after 3 blown-out flames',
    huntDetails: 'at 60%, at 40% near a flame, at any sanity after every third flame it blows out',
    traits: [
      'A flame within 4 m prevents a hunt: the Onryo blows it out instead of attacking.',
      'The more players have died, the more often it blows out flames.',
      'Never lights a flame itself.'
    ],
    signs: [
      'Put a firelight right next to a crucifix. If the crucifix burned while the flame is still lit, it’s not an Onryo.',
      'A flame went out less than 20 seconds after you lit it.',
      'It blew out a third flame and soon tried to hunt.'
    ],
    notes: {
      confuse: '<a href="#the-mimic">The Mimic</a> shows the same evidence. Check UV: if present, it’s The Mimic.',
      survive: 'place several firelights and relight them as soon as they go out.'
    }
  },
  poltergeist: {
    name: 'Poltergeist',
    hunt: '50%',
    huntDetails: 'at 50%',
    traits: [
      'Throws objects more often and harder than others.',
      'Can throw everything around it at once: −2% sanity per object.',
      'Throws an object every half second during a hunt.',
      'Powerless in an empty room.'
    ],
    signs: [
      'Make piles of objects around the room: several objects will fly at once.',
      'Objects fly while the lights are on.',
      'It threw two objects at once after a voice command. This is very rare, but it’s definitely a Poltergeist.'
    ],
    notes: { survive: 'clear the objects out of the room.' }
  },
  raiju: {
    name: 'Raiju',
    hunt: '50% / 65% near electronics',
    huntDetails: 'at 50%, at 65% near active electronics',
    speed: '1.7 m/s, 2.5 near active electronics; up to 2.8 in a chase',
    traits: [
      'Runs at 2.5 m/s near active electronics. Range: 6 m on small maps, 8 m on medium, 10 m on large.',
      'Electronics flicker from 15 m away.'
    ],
    signs: [
      'Leave a lit flashlight near your hiding spot and turn off the rest: its footsteps speed up sharply near it.'
    ],
    notes: { survive: 'turn off your devices. Don’t leave active ones behind you.' }
  },
  revenant: {
    name: 'Revenant',
    hunt: '50%',
    huntDetails: 'at 50%',
    speed: '1 m/s, 3 once it notices a player; doesn’t speed up',
    traits: ['Crawls (1 m/s) until it finds someone, then rushes at them (3 m/s).'],
    signs: ['Very slow footsteps while everyone is hiding, then a sudden dash when it sees a player.'],
    notes: { survive: 'hide at once: you can’t outrun it. If it catches up with you, use incense or black salt.' }
  },
  thaye: {
    name: 'Thaye',
    hunt: '75% to 15% as it ages',
    huntDetails: 'at 75% when young, 6% lower each time it ages, down to 15%',
    speed: '2.75 to 1 m/s as it ages; doesn’t speed up',
    traits: [
      'Young: 2.75 m/s and very active. Old: 1 m/s and hardly active.',
      'Ages every 1–2 minutes while players are nearby.',
      'Doesn’t speed up in a chase.'
    ],
    signs: [
      'Wild activity at first, then ever quieter and slower.',
      'Ouija board: ask its age, then again a few minutes later. The number goes up.'
    ],
    notes: { survive: 'find hiding spots first. Stay near it for a while and it will weaken.' }
  },
  shade: {
    name: 'Shade',
    hunt: '35%',
    huntDetails: 'at 35%',
    traits: [
      'While a player is in its room, it doesn’t start a hunt or interact, except on a voice command.',
      'Hardly ever causes ghost events at high sanity.',
      'Appears more often as a black silhouette or a ball of mist.'
    ],
    signs: [
      'Very quiet, but gets active once everyone leaves.',
      'Sanity is low and you’re standing in its room, yet there’s no hunt.',
      'If it started a hunt in the same room as a player (not from a cursed possession), it’s not a Shade.',
      'If it sang during a ghost event, it’s not a Shade.'
    ],
    sounds: [
      { title: 'Hear the singing', tracks: ['female', 'male'] }
    ],
    notes: { important: 'to gather evidence, set up your equipment and leave the room.' }
  },
  phantom: {
    name: 'Phantom',
    hunt: '50%',
    huntDetails: 'at 50%',
    traits: [
      'Almost invisible during a hunt: it vanishes for 1–2 seconds at a time.',
      'Sanity drains quickly near it during a ghost event or a hunt.',
      'Outside hunts it walks to a random player (no teleport) and leaves EMF 2 next to them at head height.',
      'Disappears when photographed.'
    ],
    signs: [
      'Photograph it in DOTS or during a ghost event: it vanishes and isn’t in the photo.',
      'It blinks into view very rarely during a hunt.'
    ],
    notes: { survive: 'don’t lead it in circles; go by its footsteps. Use incense a little earlier than usual.' }
  },
  hantu: {
    name: 'Hantu',
    hunt: '50%',
    huntDetails: 'at 50%',
    speed: '1.4 (warm) to 2.7 m/s (freezing); doesn’t speed up',
    traits: [
      'The colder the room, the faster it is: from 1.4 m/s (15 °C or more) to 2.7 m/s (0 °C or less).',
      'Doesn’t speed up in a chase.',
      'Can’t turn the fuse box on, and turns it off twice as often as others.'
    ],
    signs: [
      'With the fuse box off, you can see freezing breath at its head during a hunt.',
      'Its footsteps change pace sharply between warm and cold rooms.',
      'If the ghost turned the fuse box on, it’s not a Hantu.'
    ],
    notes: {
      confuse: '<a href="#the-mimic">The Mimic</a> shows the same evidence. Check the spirit box: if it responds, it’s The Mimic.',
      survive: 'keep the fuse box on and leave the cold room when a hunt starts.'
    }
  },
  yurei: {
    name: 'Yurei',
    hunt: '50%',
    huntDetails: 'at 50%',
    traits: [
      'Slams a door and drains 15% sanity from everyone within 7.5 m.',
      'Outside hunts, it only opens or closes doors fully.',
      'After incense it stays in its room for 90 seconds.'
    ],
    signs: [
      'A door slammed shut outside a hunt.',
      'You can’t stop a moving door by hand.',
      'It closed a door during a hunt with no players near that door.',
      'If a door moved only partway outside a hunt, it’s not a Yurei (tent doors don’t count).'
    ],
    notes: { survive: 'keep the doors in its room closed: it can only slam an open one.' }
  }
};
