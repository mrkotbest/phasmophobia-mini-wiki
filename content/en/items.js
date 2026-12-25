export const items = {
  'emf-reader': {
    name: 'EMF Reader',
    purpose: 'detects ghost activity and the EMF 5 evidence.',
    price: '$45, up to 2, included in the starter kit.',
    usage: [
      'Turn it on and hold it where the ghost interacted. The trace lasts 20 seconds.',
      'Check the level: 2 — interaction, 3 — throw, 4 — ghost event, 5 — <strong>evidence</strong>.',
      'If the ghost has this evidence, each interaction has a 33% chance of showing level 5. Check several times.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Range', 'Details'],
      rows: [
        ['I', 'from the start', '1.7 m', 'needle gauge, imprecise'],
        ['II', '18', '2 m', '5 lights and sound'],
        ['III', '46', '3.5 m', 'screen: up to 3 traces with distance and direction']
      ]
    },
    notes: { careful: 'turn it off during a hunt, because it attracts the ghost.' }
  },
  'spirit-box': {
    name: 'Spirit Box',
    purpose: 'gives the Spirit Box evidence if the ghost responds.',
    price: '$50, up to 2, included in the starter kit.',
    usage: [
      'Enter the ghost room and turn off the light.',
      'Turn the device on and ask: “Where are you?”, “How old are you?”, “Are you friendly?”. You can pick a question from the menu instead of speaking.',
      'A ghost icon or a white light means a response: <strong>evidence</strong>. A cross or a red light means no response.',
      'No answer? Try another spot or stay in the room alone: some ghosts respond only to a lone player.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Range', 'Response chance'],
      rows: [
        ['I', 'from the start', '3 m', '60%'],
        ['II', '23', '4 m', '70%'],
        ['III', '46', '5 m', '80%']
      ]
    },
    notes: { careful: 'a response from a <a href="#moroi">Moroi</a> curses you.' }
  },
  'ghost-writing-book': {
    name: 'Ghost Writing Book',
    purpose: 'gives the Ghost Writing evidence.',
    price: '$40, up to 2, included in the starter kit.',
    usage: [
      'Place it open in the ghost room and wait. The ghost tries every 45–89 seconds.',
      'Scribbles or a drawing appeared — <strong>evidence</strong>.',
      'If the ghost threw the book, it doesn’t have this evidence (or the difficulty hides it).'
    ],
    table: {
      head: ['Tier', 'Player level', 'Range', 'Writing chance'],
      rows: [
        ['I', 'from the start', '3 m', '51%'],
        ['II', '23', '4 m', '67%'],
        ['III', '55', '5 m', '76%']
      ]
    }
  },
  thermometer: {
    name: 'Thermometer',
    purpose: 'finds the ghost room (it is colder) and the Freezing Temperatures evidence.',
    price: '$30, up to 2, included in the starter kit.',
    usage: [
      'Walk through the rooms and find the coldest one.',
      'Evidence is a reading below 1 °C on tiers II and III, below 0 °C on tier I.',
      'Visible breath doesn’t count as evidence.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Details'],
      rows: [
        ['I', 'from the start', 'very slow, but not electronic and doesn’t attract the ghost'],
        ['II', '27', 'hold the button, one reading every 2.5 s'],
        ['III', '65', 'one reading every 1.5 s, more accurate']
      ]
    }
  },
  'uv-light': {
    name: 'UV Light',
    purpose: 'reveals fingerprints and footprints, the Ultraviolet evidence.',
    price: '$35, up to 2, included in the starter kit.',
    usage: [
      'Shine it on a door, light switch or window right after the ghost touches it. A print lasts 2 minutes, 1 on Insanity.',
      'If the ghost isn’t touching any doors, pour salt and shine the light on the floor once the ghost steps in it.',
      'Keep the beam on a print and it will glow on its own for up to 5 seconds, enough for a photo.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Details', 'Print charging time'],
      rows: [
        ['I', 'from the start', 'flashlight, narrow beam', '5 s'],
        ['II', '18', 'glowstick: can be dropped on the floor, doesn’t attract the ghost', '2.5 s'],
        ['III', '46', 'flashlight, wide beam', '1.5 s']
      ]
    }
  },
  salt: {
    name: 'Salt',
    purpose: 'shows where the ghost walks and helps find footprints under UV.',
    price: '$15, up to 3, from level 8, consumable.',
    usage: [
      'Pour it in doorways and at corners.',
      'When the ghost steps in it, shine UV on the floor nearby. Footprints last 10–15 seconds.',
      'If it walked through without disturbing the salt, it may be a <a href="#wraith">Wraith</a> or an enraged <a href="#gallu">Gallu</a>.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Uses', 'Details'],
      rows: [
        ['I', '8', '2', 'small pile'],
        ['II', '39', '3', 'long line'],
        ['III', '65', '3', 'black: halves the ghost’s speed for 2 s in a hunt, turns it around outside one']
      ]
    }
  },
  'video-camera': {
    name: 'Video Camera',
    purpose: 'finds the Ghost Orb evidence, records videos for money and lets you watch from the truck.',
    price: '$50, up to 4, included in the starter kit.',
    usage: [
      'Turn off the light in the room and turn on night vision.',
      'Look for a small glowing dot drifting through the room — <strong>evidence</strong>.',
      'You can leave the camera in the room and watch from the computer in the truck.',
      'To record a video, hold the use button. The journal takes 5 videos.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Details'],
      rows: [
        ['I', 'from the start', 'poor picture, heavy interference'],
        ['II', '27', 'better picture, less interference'],
        ['III', '49', 'best picture, almost no interference']
      ]
    }
  },
  'dots-projector': {
    name: 'DOTS Projector',
    purpose: 'gives the DOTS evidence: a silhouette running through the grid.',
    price: '$65, up to 2, included in the starter kit.',
    usage: [
      'Place it in the ghost room and turn off the light.',
      'Wait for a green silhouette, which appears for a couple of seconds. It’s easier to see through a camera with night vision.',
      'Can’t see it? Leave the room and watch through a camera: it may be a <a href="#goryo">Goryo</a>.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Details'],
      rows: [
        ['I', 'from the start', 'handheld, narrow beam'],
        ['II', '27', 'placed on a surface, covers 2.5 m around it'],
        ['III', '49', 'wide 7 m beam that rotates by itself']
      ]
    }
  },
  crucifix: {
    name: 'Crucifix',
    purpose: 'prevents the ghost from starting a hunt.',
    price: '$30, up to 2, from level 7, consumable.',
    usage: [
      'Place it on the floor of the ghost room before sanity gets low.',
      'Walls don’t block it, but it must be on the same floor.',
      'Check whether it has burned.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Range', 'Charges'],
      rows: [
        ['I', '7', '3 m', '1'],
        ['II', '34', '4 m', '2'],
        ['III', '80', '5 m', '2, an unused one can also prevent a cursed hunt']
      ]
    },
    notes: {
      careful: 'it won’t stop a hunt that has already started.',
      exceptions: 'it works at 1.5 times the range on a <a href="#demon">Demon</a>, 2 m less on an enraged <a href="#gallu">Gallu</a> and 1 m more on a weakened one.'
    }
  },
  incense: {
    name: 'Incense',
    purpose: 'saves you in a hunt and delays the next one.',
    price: '$15, up to 4, from level 14, consumable (except tier III). Needs an igniter.',
    tips: [
      '<strong>During a hunt:</strong> light it when the ghost is close. For 5 seconds it can’t see or kill you: get away and hide. This also delays the next hunt. A second incense blinds it again.',
      '<strong>Outside a hunt:</strong> light it near the ghost and it can’t hunt for 90 seconds. Using another before that time is up does nothing.',
      'The duration is the same for every tier.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Range', 'During a hunt'],
      rows: [
        ['I', '14', '3 m', 'blinds'],
        ['II', '37', '4 m', 'blinds and halves the speed'],
        ['III', '80', '5 m', 'blinds and stops the ghost']
      ]
    },
    notes: {
      exceptions: '<a href="#demon">Demon</a> — 60 s, <a href="#spirit">Spirit</a> — 180 s, <a href="#moroi">Moroi</a> is blinded for 7 s, <a href="#gallu">Gallu</a> gets enraged.'
    }
  },
  'sanity-medication': {
    name: 'Sanity Medication',
    purpose: 'restores sanity.',
    price: '$20, up to 4, from level 14, consumable.',
    tips: [
      'You can take it only when your sanity is below 95%.',
      'Restores: Amateur 40%, Intermediate 35%, Professional 30%, Nightmare 25%, Insanity 20%.',
      'Lifts the curse of a <a href="#moroi">Moroi</a>.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Details'],
      rows: [
        ['I', '14', 'works over 20 s'],
        ['II', '39', 'works over 10 s'],
        ['III', '75', 'works over 10 s and gives 10 s of sprinting without getting tired']
      ]
    }
  },
  firelight: {
    name: 'Firelight',
    purpose: 'slows sanity drain in the dark. Prevents a hunt by an <a href="#onryo">Onryo</a>.',
    price: '$15, up to 4, from level 12. Needs an igniter.',
    usage: [
      'Light it. Hold tier I in your hand; for tiers II and III it’s enough to stand within 2 m.',
      'The ghost can blow it out, which also tells you it’s nearby.',
      'It isn’t electronic, so it doesn’t attract the ghost during a hunt.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Burns for', 'Sanity drain'],
      rows: [
        ['I', '12', '5 min', '−33%'],
        ['II', '37', '10 min', '−50%'],
        ['III', '75', 'the whole contract, even in rain', '−66%']
      ]
    }
  },
  igniter: {
    name: 'Igniter',
    purpose: 'lights incense, firelights and the summoning circle.',
    price: '$10, up to 4, from level 12.',
    tips: [
      'Just carry it with you: it has its own slot. Press the use button and the incense in your hand lights by itself.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Lasts'],
      rows: [
        ['I', '12', '10 matches, 10 s each'],
        ['II', '37', '5 min'],
        ['III', '52', '10 min, works in rain']
      ]
    }
  },
  'motion-sensor': {
    name: 'Motion Sensor',
    purpose: 'shows where the ghost passes.',
    price: '$100, up to 4, from level 3.',
    usage: [
      'Place it in a doorway or on the ghost’s path.',
      'When triggered, it flashes and lights up green on the map in the truck (tier I only when it is on a wall).'
    ],
    table: {
      head: ['Tier', 'Player level', 'Details'],
      rows: [
        ['I', '3', '1.5 m beam, also reacts to players'],
        ['II', '42', 'beam or cone, beeps, shows the direction'],
        ['III', '70', '1.5 m circle on the floor, reacts only to the ghost']
      ]
    }
  },
  'sound-sensor': {
    name: 'Sound Sensor',
    purpose: 'helps find the ghost room by sound, handy on large maps.',
    price: '$80, up to 4, from level 10.',
    usage: [
      'Place it between several rooms.',
      'Watch the monitor and the map in the truck: the icon on the map shows what kind of sound it is. You can change the range there too.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Range'],
      rows: [
        ['I', '10', '5 or 10 m'],
        ['II', '32', '5, 10 or 15 m'],
        ['III', '52', 'up to 15 m, can be aimed forward or sideways']
      ]
    }
  },
  'parabolic-microphone': {
    name: 'Parabolic Microphone',
    purpose: 'hears the ghost from afar and through walls.',
    price: '$50, up to 2, from level 5.',
    usage: [
      'Turn it on inside the building and turn around slowly: you hear what is in front of you.',
      'A scream means a <a href="#banshee">Banshee</a>.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Range', 'Details'],
      rows: [
        ['I', '5', '20 m', 'sound only'],
        ['II', '32', '30 m', 'screen with the volume'],
        ['III', '70', '30 m', 'shows where the source is; hears adjacent floors']
      ]
    },
    notes: { careful: 'a <a href="#moroi">Moroi</a> can curse you through it.' }
  },
  'sound-recorder': {
    name: 'Sound Recorder',
    purpose: 'records ghost sounds for money and experience. The journal takes 3 recordings.',
    price: '$30, up to 2, from level 4.',
    usage: [
      'Turn it on and go where the meter rises.',
      'When the meter is full, hold the use button.',
      'Record different sounds: a repeat gives only 20% of the reward.',
      'A scream means a <a href="#banshee">Banshee</a>.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Hears', 'Records'],
      rows: [
        ['I', '4', '5 m', '1 m'],
        ['II', '39', '6.5 m', '1.5 m'],
        ['III', '60', '7.5 m', '2 m, shows the direction']
      ]
    },
    notes: { careful: 'recording a <a href="#moroi">Moroi</a> curses you.' }
  },
  'photo-camera': {
    name: 'Photo Camera',
    purpose: 'takes photos for money and objectives. The journal takes 5 photos.',
    price: '$40, up to 3, from level 2.',
    usage: [
      'Photograph the ghost (within 5.9 m), evidence, prints, a burned crucifix and cursed possessions (within 3.5 m).',
      'Wait for a green light or a frame on the screen. A yellow light or a pale frame means a repeat, 20% of the reward.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Time between photos'],
      rows: [
        ['I', '2', '3 s'],
        ['II', '23', '2 s, has a screen'],
        ['III', '55', '1 s, less interference']
      ]
    }
  },
  'dowsing-rods': {
    name: 'Dowsing Rods',
    purpose: 'help find the bone.',
    price: '$60, up to 2, from level 45.',
    usage: [
      'Take them in your hands, stand still and turn around.',
      'When the rods cross, the bone is in that direction. If they stay crossed whichever way you turn, you’re very close.',
      'During a hunt they point to the ghost instead of the bone.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Range', 'Details'],
      rows: [
        ['I', '45', '10 m', 'always crossed within 7 m'],
        ['II', '60', '15 m', 'tilt to show the floor'],
        ['III', '75', '20 m', 'show the floor, work while you walk']
      ]
    }
  },
  flashlight: {
    name: 'Flashlight',
    purpose: 'gives light. During a hunt it flickers if the ghost is within 10 m.',
    price: '$30, up to 4, included in the starter kit.',
    tips: [
      'Works alongside the item in your other hand. Turn it off during a hunt, because it attracts the ghost.'
    ],
    table: {
      head: ['Tier', 'Player level', 'Details'],
      rows: [
        ['I', 'from the start', 'dim'],
        ['II', '18', 'brighter, narrow beam'],
        ['III', '34', 'bright and wide']
      ]
    }
  },
  'head-gear': {
    name: 'Head Gear',
    purpose: 'keeps your hands free; each tier is a different device.',
    price: '$60, up to 4, from level 13.',
    tips: [
      'Pick it up and it goes on your head. It takes no slot. To turn it on, hold the “Special” button (T by default) for a couple of seconds.'
    ],
    table: {
      head: ['Tier', 'Player level', 'What it is'],
      rows: [
        ['I', '13', 'camera: a teammate in the truck sees through your eyes and may spot an orb'],
        ['II', '42', 'headlamp'],
        ['III', '80', 'night vision goggles; orbs are not visible in them']
      ]
    },
    notes: { careful: 'when on, it attracts the ghost during a hunt.' }
  },
  tripod: {
    name: 'Tripod',
    purpose: 'holds a video camera where there is nowhere to put it.',
    price: '$25, up to 4, from level 9.',
    usage: ['Put a camera on the tripod and carry them together. It doesn’t fit in the inventory.'],
    table: {
      head: ['Tier', 'Player level', 'Details'],
      rows: [
        ['I', '9', 'falls over easily'],
        ['II', '34', 'the camera can be turned from the truck'],
        ['III', '60', 'the same, the most stable']
      ]
    }
  },
  'ouija-board': {
    name: 'Ouija Board',
    purpose: 'answers questions.',
    usage: ['Activate it and ask a question.', 'When you’re done, always say “Goodbye”.'],
    table: {
      head: ['Question', 'Cost'],
      rows: [
        ['Where are you? (the room the ghost is in now)', '50% sanity'],
        ['Where is the bone? Are you close? How many people are in this room? Do you speak to everyone?', '20%'],
        ['How old are you? How did you die? What is my sanity?', '5%']
      ]
    },
    notes: {
      huntStarts: 'you have no more sanity than the question costs, everyone moves 5 m away from the active board, or someone says “Hide and seek”.'
    }
  },
  'haunted-mirror': {
    name: 'Haunted Mirror',
    purpose: 'shows the ghost’s favourite room.',
    usage: [
      'Look into it for a couple of seconds, remember the room and lower it.',
      'Cost: 7.5% sanity per second, but at least 20% per use.'
    ],
    notes: { huntStarts: 'your sanity drops to 0% or was below 20% when you looked into the mirror.' }
  },
  'music-box': {
    name: 'Music Box',
    purpose: 'makes the ghost sing along and reveal where it is. Single use.',
    usage: [
      'Turn it on and follow the voice.',
      'Within 5 m the ghost appears and walks to the box: you can take a photo.',
      'Put the box on the floor, don’t throw it, and leave.',
      'Cost: 2.6% sanity per second for everyone within 3 m.'
    ],
    sounds: [
      { title: 'Listen', tracks: ['music box melody'] }
    ],
    notes: {
      huntStarts: 'the ghost reaches the box or walks towards it for more than 5 s, the box is thrown, or your sanity drops to 0%.'
    }
  },
  'tarot-cards': {
    name: 'Tarot Cards',
    purpose: '10 cards with random effects. Draw them one by one inside the building, not during a hunt.',
    cards: [
      { name: 'The Tower', effect: 'Doubles activity for 20 s' },
      { name: 'The Wheel of Fortune', effect: 'Green: +25% sanity, red: −25%' },
      { name: 'The Fool', effect: 'Nothing; pretends to be another card at first' },
      { name: 'The Devil', effect: 'Ghost event' },
      { name: 'Death', effect: 'Cursed hunt' },
      { name: 'The Hermit', effect: 'Locks the ghost in its room for 90 s (it can still hunt)' },
      { name: 'The Sun', effect: 'Sanity 100%' },
      { name: 'The Moon', effect: 'Sanity 0%' },
      { name: 'The High Priestess', effect: 'Revives a dead player. If everyone is alive, revives the next one to die' },
      { name: 'The Hanged Man', effect: 'Instant death' }
    ]
  },
  'voodoo-doll': {
    name: 'Voodoo Doll',
    purpose: 'forces the ghost to interact. Handy for EMF 5 and fingerprints.',
    usage: [
      'Press: one of 10 pins goes in at random. Cost: 5% sanity per pin.',
      'Check EMF and UV near the ghost.'
    ],
    notes: { huntStarts: 'you hit the heart pin (−10% sanity) or your sanity is already 0%.' }
  },
  'summoning-circle': {
    name: 'Summoning Circle',
    purpose: 'summons the ghost into the circle. Handy for photos and objectives.',
    usage: [
      'Light 5 candles with an igniter. Cost: 16% sanity per candle, 80% in total. Below 16% sanity a candle goes out by itself, and the fifth one starts a hunt at once.',
      'The ghost appears and stands still for 5 seconds: take a photo and run.',
      'A hunt <strong>always</strong> follows. Place an unused tier III crucifix nearby and it won’t start.'
    ]
  },
  'monkey-paw': {
    name: 'Monkey Paw',
    purpose: 'grants 3–5 wishes (fewer on higher difficulties). Each one has a price.',
    table: {
      head: ['Wish', 'What it gives', 'Price'],
      rows: [
        ['To see the ghost', 'the ghost appears', 'a hunt in 5 s and your vision darkens'],
        ['Activity', 'twice the activity for 2 min', 'the fuse box is broken for good, the exit is locked for 2 min'],
        ['To trap the ghost', 'locked in its room for a minute', 'the doors of your room lock too, then a hunt'],
        ['Sanity', 'everyone’s sanity becomes 50%', 'sanity drains 1.5 times faster, the ghost (except a <a href="#goryo">Goryo</a>) changes its room'],
        ['To be safe', 'opens the nearest hiding spot', 'the lights shatter, the ghost hears you from any distance'],
        ['To leave', 'opens the exit even during a hunt', 'you’re slow and can barely see for 5 s'],
        ['To revive a friend', 'brings a dead player back', '50% chance that you die yourself'],
        ['Knowledge', 'removes one wrong piece of evidence from the journal', 'a hunt nearby, poor sight and hearing until the end'],
        ['Weather', 'changes the weather', '−25% sanity, everyone is briefly blinded'],
        ['Anything', 'a random wish except knowledge and weather', 'the price of that wish']
      ]
    }
  }
};
