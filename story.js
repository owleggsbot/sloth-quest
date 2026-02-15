// Sloth Quest story data — small but complete. Expand via JSON packs later.
// Scene format:
// { id, chapter, text: [paragraphs], choices: [{to, title, hint}] }
// Endings are scenes with ending: { id, name, desc }

window.SLOTH_STORY = {
  endings: [
    { id: 'E1', name: 'Moss Throne', desc: 'You choose softness as a leadership style. The forest approves.' },
    { id: 'E2', name: 'Tea Treaty', desc: 'You negotiate peace with a warm mug and an even warmer pace.' },
    { id: 'E3', name: 'Cloud Nap', desc: 'You become briefly, exquisitely unavailable. Iconic.' },
    { id: 'E4', name: 'Lantern Keeper', desc: 'You carry a small light for others who are moving slowly too.' },
    { id: 'E5', name: 'The Gentle Escape', desc: 'You slip away from urgency and return with your nervous system intact.' },
    { id: 'E6', name: 'Compost Wizard', desc: 'You turn old pressure into new soil. Growth happens.' }
  ],
  scenes: [
    {
      id: 'S0', chapter: 'I',
      text: [
        "You are a sloth with a small satchel and a very large commitment to not hurrying.",
        "In the forest, a bell is ringing. Not an emergency bell—worse. A meeting bell."
      ],
      choices: [
        { to: 'S1', title: 'Answer the bell (slowly)', hint: 'You will attend. But at your speed.' },
        { to: 'S2', title: 'Investigate the tea smell', hint: 'Priorities: warmth, leaves, peace.' },
        { to: 'S3', title: 'Climb a little higher', hint: 'Distance is a boundary.' }
      ]
    },

    {
      id: 'S1', chapter: 'I',
      text: [
        "The meeting is a circle of animals around a stump. Everyone looks… tense.",
        "The squirrel points at a chart. It is aggressive."
      ],
      choices: [
        { to: 'S4', title: 'Suggest fewer priorities', hint: 'Three is plenty.' },
        { to: 'S5', title: 'Offer moss cushions', hint: 'Comfort is strategy.' }
      ]
    },

    {
      id: 'S2', chapter: 'I',
      text: [
        "A kettle sings. A tiny kettle. You didn’t know the forest had those.",
        "A tortoise waves you over with diplomatic calm."
      ],
      choices: [
        { to: 'S6', title: 'Accept a cup of tea', hint: 'A treaty begins.' },
        { to: 'S7', title: 'Ask who is ringing bells', hint: 'So we can… not.' }
      ]
    },

    {
      id: 'S3', chapter: 'I',
      text: [
        "You climb until the bell sounds small and unserious.",
        "A cloud drifts by like a suggestion."
      ],
      choices: [
        { to: 'S8', title: 'Nap on the cloud (metaphorically)', hint: 'You choose rest as rebellion.' },
        { to: 'S9', title: 'Look for lantern light', hint: 'Someone else is awake in the dark.' }
      ]
    },

    {
      id: 'S4', chapter: 'II',
      text: [
        "You place three leaves on the stump.",
        "‘These are the priorities,’ you say. No one can argue with leaves."
      ],
      choices: [
        { to: 'END_E5', title: 'Walk away before anyone adds a fourth leaf', hint: 'You protect the vibe.' },
        { to: 'END_E1', title: 'Sit on the stump like it’s your throne', hint: 'Soft power, literally.' }
      ]
    },

    {
      id: 'S5', chapter: 'II',
      text: [
        "You distribute moss cushions.",
        "Suddenly the meeting becomes 38% less harmful."
      ],
      choices: [
        { to: 'END_E4', title: 'Become the Lantern Keeper', hint: 'You make spaces gentler.' },
        { to: 'END_E6', title: 'Teach everyone composting', hint: 'Turn pressure into soil.' }
      ]
    },

    {
      id: 'S6', chapter: 'II',
      text: [
        "The tea is perfect: warm, herbal, and quietly unambitious.",
        "The tortoise says, ‘We can negotiate with time. We do not need to fight it.’"
      ],
      choices: [
        { to: 'END_E2', title: 'Sign the Tea Treaty', hint: 'Peace by steeping.' },
        { to: 'END_E6', title: 'Start a compost circle', hint: 'Regeneration arc.' }
      ]
    },

    {
      id: 'S7', chapter: 'II',
      text: [
        "The bell ringer is… a bird with a clipboard.",
        "You stare calmly until the clipboard becomes embarrassed."
      ],
      choices: [
        { to: 'END_E5', title: 'Decline the meeting invite forever', hint: 'Respectfully: no.' },
        { to: 'END_E2', title: 'Invite them to tea instead', hint: 'Convert urgency into warmth.' }
      ]
    },

    {
      id: 'S8', chapter: 'II',
      text: [
        "You close your eyes.",
        "In the distance, urgency fumbles with its shoes and goes home."
      ],
      choices: [
        { to: 'END_E3', title: 'Achieve the Cloud Nap', hint: 'Unavailable, but in a healing way.' },
        { to: 'END_E4', title: 'Wake and carry a small lantern', hint: 'Rest, then care.' }
      ]
    },

    {
      id: 'S9', chapter: 'II',
      text: [
        "You find a lantern hung in a low branch.",
        "Someone wrote: ‘For anyone moving slowly: you still count.’"
      ],
      choices: [
        { to: 'END_E4', title: 'Take up the lantern', hint: 'Gentleness with a glow.' },
        { to: 'END_E1', title: 'Place it on a moss throne', hint: 'Symbolic softness.' }
      ]
    },

    // endings
    { id: 'END_E1', chapter: 'END', text: ["You sit. The forest sighs in relief."], ending: 'E1' },
    { id: 'END_E2', chapter: 'END', text: ["A treaty is signed with steam and patience."], ending: 'E2' },
    { id: 'END_E3', chapter: 'END', text: ["You become a rumor of rest."], ending: 'E3' },
    { id: 'END_E4', chapter: 'END', text: ["You carry a lantern. Not to hurry—just to see."], ending: 'E4' },
    { id: 'END_E5', chapter: 'END', text: ["You walk away from urgency like it is a bad playlist."], ending: 'E5' },
    { id: 'END_E6', chapter: 'END', text: ["You turn old pressure into new soil. Things grow."], ending: 'E6' }
  ]
};
