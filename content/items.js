/* Facts about items, the same in every language; the texts are in the folder of each language */

/* In the order of the page; cursed possessions have a tab of their own */
export const itemGroups = ['evidence', 'protection', 'search', 'support'];

export const items = [
  { id: 'emf-reader', group: 'evidence', photo: '1/1d/EMF090_T1.png?cb=20230822153119' },
  { id: 'spirit-box', group: 'evidence', photo: 'a/ae/SpiritBox090_T1.png?cb=20230822153548' },
  {
    id: 'ghost-writing-book',
    group: 'evidence',
    photo: 'a/a2/WritingBook090_T1.png?cb=20230822153748'
  },
  { id: 'thermometer', group: 'evidence', photo: '1/1c/Thermometer090_T1.png?cb=20230822153607' },
  { id: 'uv-light', group: 'evidence', photo: '0/0b/UV090_T2.png?cb=20230822153654' },
  { id: 'salt', group: 'evidence', photo: '6/60/Salt090_T1.png?cb=20230822153506' },
  { id: 'video-camera', group: 'evidence', photo: 'd/d4/VideoCamera090_T1.png?cb=20230822153721' },
  { id: 'dots-projector', group: 'evidence', photo: '0/08/DOTS090_T1.png?cb=20230822153100' },
  { id: 'crucifix', group: 'protection', photo: '1/11/Crucifix090_T1.png?cb=20230822153036' },
  { id: 'incense', group: 'protection', photo: 'a/ae/Incense090_T1.png?cb=20230822153317' },
  { id: 'sanity-medication', group: 'protection', photo: '1/1e/Med090_T1.png?cb=20230822153336' },
  { id: 'firelight', group: 'protection', photo: '3/37/FireLight090_T1.png?cb=20230822153139' },
  { id: 'igniter', group: 'protection', photo: '0/00/Igniter090_T1.png?cb=20230822153300' },
  { id: 'motion-sensor', group: 'search', photo: '5/52/MotionSensor090_T1.png?cb=20230822153355' },
  { id: 'sound-sensor', group: 'search', photo: '4/4d/SoundSensor090_T1.png?cb=20230822153530' },
  {
    id: 'parabolic-microphone',
    group: 'search',
    photo: 'c/c1/Parabolic090_T1.png?cb=20241127123220'
  },
  { id: 'sound-recorder', group: 'search', photo: '0/01/SoundRecorder_T1.png?cb=20250704191450' },
  { id: 'photo-camera', group: 'search', photo: '5/59/PhotoCamera090_T1.png?cb=20230822153435' },
  { id: 'dowsing-rods', group: 'search', photo: '0/0c/DowsingRods_T1.png?cb=20261124181224' },
  { id: 'flashlight', group: 'support', photo: '4/43/Flash090_T1.png?cb=20230822153200' },
  { id: 'head-gear', group: 'support', photo: 'b/b8/HeadGear090_T1.png?cb=20230822153239' },
  { id: 'tripod', group: 'support', photo: 'b/bd/Tripod090_T1.png?cb=20230822153630' },
  { id: 'ouija-board', group: 'cursed', photo: '2/2f/Ouija_Board_New.png?cb=20211210172553' },
  { id: 'haunted-mirror', group: 'cursed', photo: '7/7b/Cursed_Mirror.jpg?cb=20220303041525' },
  {
    id: 'music-box',
    group: 'cursed',
    photo: '5/5f/Music_box_display.jpg?cb=20230131144318',
    sounds: [['2/2e/Adrift.ogg?cb=20211212223739']]
  },
  {
    id: 'tarot-cards',
    group: 'cursed',
    photo: 'a/a7/Tarot_Cards.png?cb=20211210181436',
    cards: [
      { picture: 'b/b1/%21TheTower.png?cb=20240601152900', chance: 20 },
      { picture: 'c/cb/%21WheelOfFortune.png?cb=20240601152942', chance: 20 },
      { picture: 'f/fa/%21TheFool.png?cb=20240601153010', chance: 17 },
      { picture: '8/8b/%21TheDevil.png?cb=20240601153044', chance: 10 },
      { picture: 'b/b4/%21Death.png?cb=20240601153123', chance: 10 },
      { picture: '9/9e/%21TheHermit.png?cb=20240601153211', chance: 10 },
      { picture: 'e/ea/%21TheSun.png?cb=20240601153242', chance: 5 },
      { picture: 'c/c1/%21TheMoon.png?cb=20240601153303', chance: 5 },
      { picture: '5/55/%21HighPriestess.png?cb=20240601152718', chance: 2 },
      { picture: 'c/c1/%21HangedMan.png?cb=20240601153325', chance: 1 }
    ]
  },
  { id: 'voodoo-doll', group: 'cursed', photo: 'e/e2/Voodoo_Doll_New.jpg?cb=20211210173413' },
  { id: 'summoning-circle', group: 'cursed', photo: 'd/de/Sc_new1.jpg?cb=20231230161505' },
  { id: 'monkey-paw', group: 'cursed', photo: 'c/cc/Monkey_Paw.png?cb=20230228154004' }
];
