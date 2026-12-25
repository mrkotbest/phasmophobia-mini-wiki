/* Facts about ghosts, the same in every language; the texts are in the folder of each language.
   Sanity: hunt thresholds in percent. Speed: metres per second, only for ghosts that do not move like an ordinary one */

export const ghosts = [
  {
    id: 'aswang',
    evidence: ['dots', 'freezing', 'writing'],
    sanity: [50],
    speed: { base: [[1.53, 1.53]], chase: [[1.53, 2.53]] }
  },
  {
    id: 'banshee',
    evidence: ['dots', 'uv', 'orb'],
    sanity: [50],
    photo: '2/26/Banshee_Discovered.jpg?cb=20231115114509',
    sounds: [
      [
        '9/9c/Banshee_Scream_1.ogg?cb=20250701181354',
        'd/d4/Banshee_Scream_2.ogg?cb=20250701181355',
        'f/f4/Banshee_Scream_3.ogg?cb=20250701181356',
        '7/73/Banshee_Scream_4.ogg?cb=20250701181405',
        '2/2b/Banshee_Scream_5.ogg?cb=20250701181357',
        '5/53/Banshee_Scream_6.ogg?cb=20250701181349',
        '1/10/Banshee_Scream_7.ogg?cb=20250701181358',
        '8/82/Banshee_Scream_8.ogg?cb=20250701181350',
        '6/69/Banshee_Scream_9.ogg?cb=20250701181351',
        'b/b0/Banshee_Scream_10.ogg?cb=20250701181352',
        '4/4c/Banshee_Scream_11.ogg?cb=20250701181359',
        '1/19/Banshee_Scream_12.ogg?cb=20250701181359',
        'e/e7/Banshee_Scream_13.ogg?cb=20250701181353',
        '6/60/Banshee_Scream_14.ogg?cb=20250701181353',
        '8/8f/Banshee_Scream_15.ogg?cb=20250701181400',
        'c/ce/Banshee_Scream_16.ogg?cb=20250701181401',
        '9/9d/Banshee_Scream_17.ogg?cb=20250701181402',
        '1/18/Banshee_Scream_18.ogg?cb=20250701181403',
        '3/35/Banshee_Scream_19.ogg?cb=20250701181403',
        '1/1a/Banshee_Scream_20.ogg?cb=20250701181404'
      ],
      [
        '7/7b/ParaSound_F_Groaning_1.wav?cb=20260414171105',
        '2/22/Female_singing_event.mp3?cb=20240308222529'
      ]
    ]
  },
  {
    id: 'the-twins',
    evidence: ['emf', 'freezing', 'radio'],
    sanity: [50],
    photo: 'f/f8/The_Twins_Discovered.jpg?cb=20231115114546',
    speed: { base: [[1.5, 1.5], [1.9, 1.9]], chase: [[1.5, 3.01]] }
  },
  {
    id: 'gallu',
    evidence: ['emf', 'uv', 'radio'],
    sanity: [40, 50, 60],
    speed: { base: [[1.36, 1.36], [1.7, 1.7], [1.96, 1.96]], chase: [[1.36, 3.23]] }
  },
  {
    id: 'goryo',
    evidence: ['emf', 'dots', 'uv'],
    always: 'dots',
    sanity: [50],
    photo: '6/6b/Goryo_Discovered.jpg?cb=20231115114525'
  },
  {
    id: 'dayan',
    evidence: ['emf', 'orb', 'radio'],
    sanity: [45, 50, 65],
    speed: { base: [[1.2, 1.2], [1.7, 1.7], [2.25, 2.25]], chase: [[1.2, 1.2], [1.7, 2.8]] }
  },
  {
    id: 'deildegast',
    evidence: ['emf', 'dots', 'writing'],
    sanity: [50],
    speed: { base: [[0.4, 3]], chase: [[0.4, 3]] }
  },
  {
    id: 'demon',
    evidence: ['uv', 'freezing', 'writing'],
    sanity: [70],
    photo: 'f/f5/Demon_Discovered.jpg?cb=20231115114516'
  },
  {
    id: 'deogen',
    evidence: ['dots', 'writing', 'radio'],
    always: 'radio',
    sanity: [40],
    photo: 'd/dd/Deogen_Discovered.jpg?cb=20231115114517',
    sounds: [['2/23/Deogen_Breathing.mp3?cb=20240112234227']],
    speed: { base: [[0.4, 3]], chase: [[0.4, 3]] }
  },
  {
    id: 'jinn',
    evidence: ['emf', 'uv', 'freezing'],
    sanity: [50],
    photo: '5/56/Jinn_Discovered.jpg?cb=20231115114529'
  },
  {
    id: 'spirit',
    evidence: ['emf', 'writing', 'radio'],
    sanity: [50],
    photo: 'c/c1/Spirit_Discovered.jpg?cb=20231115114542'
  },
  {
    id: 'yokai',
    evidence: ['dots', 'orb', 'radio'],
    sanity: [50, 80],
    photo: '2/27/Yokai_Discovered.jpg?cb=20231115114550'
  },
  {
    id: 'kormos',
    evidence: ['uv', 'orb', 'radio'],
    sanity: [50, 70],
    sounds: [
      [
        '2/22/Female_singing_event.mp3?cb=20240308222529',
        '2/22/Male_singing_event.mp3?cb=20240308222438'
      ]
    ],
    speed: { base: [[1.7, 1.7], [2.21, 2.21]], chase: [[1.7, 3.65]] }
  },
  {
    id: 'mare',
    evidence: ['orb', 'writing', 'radio'],
    sanity: [40, 60],
    photo: '3/32/Mare_Discovered.jpg?cb=20231115114529'
  },
  {
    id: 'the-mimic',
    evidence: ['uv', 'freezing', 'radio'],
    fake: 'orb',
    sanity: [],
    photo: 'e/e0/The_Mimic_Discovered.jpg?cb=20231115114545',
    speed: { base: [[0.4, 3]], chase: [[0.4, 3.71]] }
  },
  {
    id: 'wraith',
    evidence: ['emf', 'dots', 'radio'],
    sanity: [50],
    photo: 'c/c1/Wraith_Discovered.jpg?cb=20231115114549'
  },
  {
    id: 'moroi',
    evidence: ['freezing', 'writing', 'radio'],
    always: 'radio',
    sanity: [50],
    photo: '9/95/Moroi_Discovered.jpg?cb=20231115114530',
    speed: { base: [[1.5, 2.25]], chase: [[1.5, 3.71]] }
  },
  {
    id: 'myling',
    evidence: ['emf', 'uv', 'writing'],
    sanity: [50],
    photo: 'e/e0/Myling_Discovered.jpg?cb=20231115114531'
  },
  {
    id: 'obake',
    evidence: ['emf', 'uv', 'orb'],
    always: 'uv',
    sanity: [50],
    photo: '7/7e/Obake_Discovered.jpg?cb=20231115114533'
  },
  {
    id: 'obambo',
    evidence: ['dots', 'uv', 'writing'],
    sanity: [10, 65],
    speed: { base: [[1.45, 1.45], [1.96, 1.96]], chase: [[1.45, 3.23]] }
  },
  {
    id: 'oni',
    evidence: ['emf', 'dots', 'freezing'],
    sanity: [50],
    photo: '8/86/Oni_Discovered.jpg?cb=20231115114533'
  },
  {
    id: 'onryo',
    evidence: ['freezing', 'orb', 'radio'],
    sanity: [40, 60],
    photo: 'f/f3/Onryo_Discovered.jpg?cb=20231115114534'
  },
  {
    id: 'poltergeist',
    evidence: ['uv', 'writing', 'radio'],
    sanity: [50],
    photo: '1/10/Poltergeist_Discovered.jpg?cb=20231115114536'
  },
  {
    id: 'raiju',
    evidence: ['emf', 'dots', 'orb'],
    sanity: [50, 65],
    photo: 'a/aa/Raiju_Discovered.jpg?cb=20231115114537',
    speed: { base: [[1.7, 1.7], [2.5, 2.5]], chase: [[1.7, 2.8]] }
  },
  {
    id: 'revenant',
    evidence: ['freezing', 'orb', 'writing'],
    sanity: [50],
    photo: '1/16/Revenant_Discovered.jpg?cb=20231115114538',
    speed: { base: [[1, 1]], chase: [[3, 3]] }
  },
  {
    id: 'thaye',
    evidence: ['dots', 'orb', 'writing'],
    sanity: [15, 75],
    photo: '6/6a/Thaye_Discovered.jpg?cb=20231115114544',
    speed: { base: [[1, 2.75]], chase: [[1, 2.75]] }
  },
  {
    id: 'shade',
    evidence: ['emf', 'freezing', 'writing'],
    sanity: [35],
    photo: 'f/ff/Shade_Discovered.jpg?cb=20231115114541',
    sounds: [
      [
        '2/22/Female_singing_event.mp3?cb=20240308222529',
        '2/22/Male_singing_event.mp3?cb=20240308222438'
      ]
    ]
  },
  {
    id: 'phantom',
    evidence: ['dots', 'uv', 'radio'],
    sanity: [50],
    photo: '2/27/Phantom_Discovered.jpg?cb=20231115114535'
  },
  {
    id: 'hantu',
    evidence: ['uv', 'freezing', 'orb'],
    always: 'freezing',
    sanity: [50],
    photo: 'e/e0/Hantu_Discovered.jpg?cb=20231115114526',
    speed: { base: [[1.4, 2.7]], chase: [[1.4, 2.7]] }
  },
  {
    id: 'yurei',
    evidence: ['dots', 'freezing', 'orb'],
    sanity: [50],
    photo: '3/31/Yurei_Discovered.jpg?cb=20231115114551'
  }
];
