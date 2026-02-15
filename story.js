// Sloth Quest story data — v2: denser, more endings, more branching.
// Scene format:
// { id, chapter, text: [paragraphs], choices: [{to, title, hint}] }
// Endings are scenes with ending: { id, chapter:'END', text:[...], ending:'E#' }

window.SLOTH_STORY = {
  endings: [
    { id: 'E1',  name: 'Moss Throne',         desc: 'You choose softness as a leadership style. The forest approves.' },
    { id: 'E2',  name: 'Tea Treaty',          desc: 'You negotiate peace with a warm mug and an even warmer pace.' },
    { id: 'E3',  name: 'Cloud Nap',           desc: 'You become briefly, exquisitely unavailable. Iconic.' },
    { id: 'E4',  name: 'Lantern Keeper',      desc: 'You carry a small light for others who are moving slowly too.' },
    { id: 'E5',  name: 'The Gentle Escape',   desc: 'You slip away from urgency and return with your nervous system intact.' },
    { id: 'E6',  name: 'Compost Wizard',      desc: 'You turn old pressure into new soil. Growth happens.' },
    { id: 'E7',  name: 'Rain Listener',       desc: 'You learn the language of weather and stop arguing with it.' },
    { id: 'E8',  name: 'Schedule Saboteur',   desc: 'You replace everyone’s calendar with “maybe” and nobody dies.' },
    { id: 'E9',  name: 'Berry Auditor',       desc: 'You prove there is enough. The panic loosens its grip.' },
    { id: 'E10', name: 'Hammock Engineer',    desc: 'You build rest into the system. Productivity is forced to cope.' },
    { id: 'E11', name: 'Boundary Diplomat',   desc: 'You say no kindly—and the world does not end.' },
    { id: 'E12', name: 'Slow Parade',         desc: 'You lead a tiny parade for gentle progress. It is absurdly effective.' }
  ],

  scenes: [
    // CHAPTER I — THE BELL
    {
      id: 'S0', chapter: 'I',
      text: [
        "You are a sloth with a small satchel and a very large commitment to not hurrying.",
        "In the forest, a bell is ringing. Not an emergency bell—worse. A meeting bell.",
        "Somewhere, a clipboard is vibrating with purpose."
      ],
      choices: [
        { to: 'S1', title: 'Answer the bell (slowly)', hint: 'You will attend. But at your speed.' },
        { to: 'S2', title: 'Follow the tea smell', hint: 'Warmth is a valid governance model.' },
        { to: 'S3', title: 'Climb higher', hint: 'Distance is a boundary you can hold with your whole body.' }
      ]
    },

    {
      id: 'S1', chapter: 'I',
      text: [
        "The meeting is a circle of animals around a stump. Everyone looks tense in a way that suggests spreadsheets.",
        "A squirrel points at a chart. The chart is… aggressive.",
        "A bird with a clipboard clears their throat like it’s a weapon."
      ],
      choices: [
        { to: 'S4', title: 'Suggest fewer priorities', hint: 'Three is plenty. Leaves can be used as evidence.' },
        { to: 'S5', title: 'Offer moss cushions', hint: 'Comfort is not a perk. It’s infrastructure.' },
        { to: 'S10', title: 'Ask what happens if we do nothing', hint: 'Some problems dissolve when you stop feeding them.' }
      ]
    },

    {
      id: 'S2', chapter: 'I',
      text: [
        "A tiny kettle sings. You didn’t know the forest had those.",
        "A tortoise pours tea with diplomatic calm.",
        "‘Time is not your enemy,’ they say. ‘It’s just… available.’"
      ],
      choices: [
        { to: 'S6', title: 'Accept a cup', hint: 'A treaty begins with a mug.' },
        { to: 'S7', title: 'Ask who is ringing bells', hint: 'So we can… not.' },
        { to: 'S11', title: 'Sit in silence and listen to rain', hint: 'There is data in quiet.' }
      ]
    },

    {
      id: 'S3', chapter: 'I',
      text: [
        "You climb until the bell becomes small and unserious.",
        "A cloud drifts by like a suggestion.",
        "Up here, urgency has to shout—and it’s already out of breath."
      ],
      choices: [
        { to: 'S8', title: 'Choose rest as rebellion', hint: 'You close your eyes. The world continues without your panic.' },
        { to: 'S9', title: 'Look for lantern light', hint: 'Someone else is awake in the dark.' },
        { to: 'S12', title: 'Build a hammock system', hint: 'If rest is hard, we should redesign the forest.' }
      ]
    },

    // CHAPTER II — MOVES
    {
      id: 'S4', chapter: 'II',
      text: [
        "You place three leaves on the stump.",
        "‘These are the priorities,’ you say.",
        "No one can argue with leaves without looking ridiculous."
      ],
      choices: [
        { to: 'S13', title: 'Defend the leaf limit', hint: 'Protect the vibe from a fourth leaf.' },
        { to: 'S14', title: 'Offer a moss throne', hint: 'Soft power, literally.' }
      ]
    },

    {
      id: 'S5', chapter: 'II',
      text: [
        "You distribute moss cushions.",
        "The meeting becomes 38% less harmful.",
        "People stop gripping their plans like survival gear."
      ],
      choices: [
        { to: 'S15', title: 'Become the Lantern Keeper', hint: 'You make spaces gentler on purpose.' },
        { to: 'S16', title: 'Start a compost circle', hint: 'Turn pressure into soil.' },
        { to: 'S17', title: 'Teach boundary sentences', hint: 'Kind no’s. Clean yes’s.' }
      ]
    },

    {
      id: 'S6', chapter: 'II',
      text: [
        "The tea is perfect: warm, herbal, and quietly unambitious.",
        "The tortoise says, ‘We can negotiate with time. We do not need to fight it.’",
        "A squirrel softens. This is unprecedented."
      ],
      choices: [
        { to: 'END_E2', title: 'Sign the Tea Treaty', hint: 'Peace by steeping.' },
        { to: 'S16', title: 'Offer compost instead of panic', hint: 'Regeneration arc.' },
        { to: 'S18', title: 'Audit the berry supply', hint: 'Sometimes fear is just bad inventory.' }
      ]
    },

    {
      id: 'S7', chapter: 'II',
      text: [
        "The bell ringer is a bird with a clipboard.",
        "You stare calmly until the clipboard becomes embarrassed.",
        "The bird says, very quietly, ‘I just don’t want to be blamed.’"
      ],
      choices: [
        { to: 'END_E11', title: 'Teach a boundary sentence', hint: 'A kind no is a gift.' },
        { to: 'END_E5', title: 'Decline the meeting invite forever', hint: 'Respectfully: no.' },
        { to: 'END_E8', title: 'Replace the schedule with “maybe”', hint: 'Liberate everyone’s Tuesday.' }
      ]
    },

    {
      id: 'S8', chapter: 'II',
      text: [
        "You close your eyes.",
        "In the distance, urgency fumbles with its shoes and goes home.",
        "Somebody below mistakes your nap for confidence."
      ],
      choices: [
        { to: 'END_E3', title: 'Achieve the Cloud Nap', hint: 'Unavailable, but in a healing way.' },
        { to: 'END_E12', title: 'Lead a slow parade', hint: 'Gentle progress, but make it ceremonial.' },
        { to: 'END_E7', title: 'Listen to rain like it’s advice', hint: 'Weather has notes.' }
      ]
    },

    {
      id: 'S9', chapter: 'II',
      text: [
        "You find a lantern hung in a low branch.",
        "Someone wrote: ‘For anyone moving slowly: you still count.’",
        "The note is a tiny miracle. You pocket it."
      ],
      choices: [
        { to: 'END_E4', title: 'Take up the lantern', hint: 'Gentleness with a glow.' },
        { to: 'END_E1', title: 'Place it on a moss throne', hint: 'Symbolic softness.' },
        { to: 'END_E10', title: 'Design a hammock system', hint: 'Rest… but with architecture.' }
      ]
    },

    {
      id: 'S10', chapter: 'II',
      text: [
        "You ask what happens if the forest does nothing.",
        "A long pause spreads through the circle like sunlight.",
        "The squirrel whispers, ‘Honestly? Probably nothing.’"
      ],
      choices: [
        { to: 'END_E5', title: 'Walk away, peacefully', hint: 'You refuse manufactured emergencies.' },
        { to: 'END_E12', title: 'Start a slow parade anyway', hint: 'Celebrate calm competence.' }
      ]
    },

    {
      id: 'S11', chapter: 'II',
      text: [
        "You sit and listen.",
        "Rain ticks on leaves like quiet applause.",
        "You realize half the forest’s panic is just thirsty bodies and loud thoughts."
      ],
      choices: [
        { to: 'END_E7', title: 'Become a Rain Listener', hint: 'You stop arguing with weather and time.' },
        { to: 'S18', title: 'Audit the berry supply', hint: 'Let’s fix scarcity math.' }
      ]
    },

    {
      id: 'S12', chapter: 'II',
      text: [
        "You test a branch. You test another.",
        "You design a hammock system that holds the weight of a day without collapsing it.",
        "Somewhere, a productivity guru shivers."
      ],
      choices: [
        { to: 'END_E10', title: 'Ship the hammock system', hint: 'Rest, but scalable.' },
        { to: 'END_E1', title: 'Declare yourself Moss Monarch', hint: 'If you must lead, lead softly.' }
      ]
    },

    {
      id: 'S13', chapter: 'III',
      text: [
        "You guard the stump against priority creep.",
        "A raccoon tries to add a fourth leaf. You gently place it back into the universe.",
        "The forest learns restraint. Barely."
      ],
      choices: [
        { to: 'END_E11', title: 'Teach boundary diplomacy', hint: 'No, but with love.' },
        { to: 'END_E8', title: 'Sabotage the schedule', hint: 'The clipboard must be stopped.' }
      ]
    },

    {
      id: 'S14', chapter: 'III',
      text: [
        "You sit on a moss throne like it’s normal.",
        "It becomes normal.",
        "Softness begins to look like authority."
      ],
      choices: [
        { to: 'END_E1', title: 'Moss Throne', hint: 'A gentle reign.' },
        { to: 'END_E12', title: 'Hold a slow coronation parade', hint: 'Ceremony for calm.' }
      ]
    },

    {
      id: 'S15', chapter: 'III',
      text: [
        "You hang lanterns along the path, low enough for everyone.",
        "No one trips on the dark parts of their day.",
        "This is what care looks like when it’s designed, not improvised."
      ],
      choices: [
        { to: 'END_E4', title: 'Lantern Keeper', hint: 'Light, not pressure.' },
        { to: 'END_E12', title: 'Invite everyone to a slow parade', hint: 'Community, but gentle.' }
      ]
    },

    {
      id: 'S16', chapter: 'III',
      text: [
        "You start a compost circle.",
        "People bring old shame, stale goals, and expired panic.",
        "The pile warms. Something changes shape."
      ],
      choices: [
        { to: 'END_E6', title: 'Compost Wizard', hint: 'Pressure becomes soil.' },
        { to: 'END_E9', title: 'Audit berries and redistribute', hint: 'Abundance, but organized.' }
      ]
    },

    {
      id: 'S17', chapter: 'III',
      text: [
        "You teach the forest a sentence: ‘I can’t do that, but I can do this.’",
        "A hush. Then relief.",
        "The bird with the clipboard starts crying quietly."
      ],
      choices: [
        { to: 'END_E11', title: 'Boundary Diplomat', hint: 'Kind no’s. Clean yes’s.' },
        { to: 'END_E2', title: 'Tea Treaty, as aftercare', hint: 'We debrief with warmth.' }
      ]
    },

    {
      id: 'S18', chapter: 'III',
      text: [
        "You audit the berry supply.",
        "The numbers are fine.",
        "The panic was never about berries. It was about not feeling safe."
      ],
      choices: [
        { to: 'END_E9', title: 'Become the Berry Auditor', hint: 'Fear loses its spreadsheet.' },
        { to: 'END_E10', title: 'Build a hammock system', hint: 'Safety, but structural.' }
      ]
    },

    // ENDINGS
    { id: 'END_E1',  chapter: 'END', text: ["You sit. The forest sighs in relief."], ending: 'E1' },
    { id: 'END_E2',  chapter: 'END', text: ["A treaty is signed with steam and patience."], ending: 'E2' },
    { id: 'END_E3',  chapter: 'END', text: ["You become a rumor of rest."], ending: 'E3' },
    { id: 'END_E4',  chapter: 'END', text: ["You carry a lantern. Not to hurry—just to see."], ending: 'E4' },
    { id: 'END_E5',  chapter: 'END', text: ["You walk away from urgency like it is a bad playlist."], ending: 'E5' },
    { id: 'END_E6',  chapter: 'END', text: ["You turn old pressure into new soil. Things grow."], ending: 'E6' },
    { id: 'END_E7',  chapter: 'END', text: ["You listen to rain until it stops sounding like a threat."], ending: 'E7' },
    { id: 'END_E8',  chapter: 'END', text: ["The schedule is replaced by a soft, collective maybe."], ending: 'E8' },
    { id: 'END_E9',  chapter: 'END', text: ["You prove there is enough. The fear loosens."], ending: 'E9' },
    { id: 'END_E10', chapter: 'END', text: ["Rest becomes part of the design. The system calms."], ending: 'E10' },
    { id: 'END_E11', chapter: 'END', text: ["You say no kindly. The world does not end."], ending: 'E11' },
    { id: 'END_E12', chapter: 'END', text: ["A slow parade winds through the trees. Everyone feels… better."], ending: 'E12' }
  ]
};
