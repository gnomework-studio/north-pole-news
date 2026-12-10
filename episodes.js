/**
 * NPNN — North Pole News Network
 * 25 Daily Broadcasts (December 1–25) & Serialized Mystery Data
 * "The Case of the Great Gingerbread Vanishing"
 */

window.NPNN_CAST = {
  pippin: {
    id: 'pippin',
    name: 'Pippin Jingleton',
    role: 'Chief Anchor · Tinsel Tower',
    initials: 'PJ',
    accent: '#C8322B',
    pitch: 1.14,
    rate: 1.04
  },
  barnaby: {
    id: 'barnaby',
    name: 'Barnaby Frost',
    role: 'Weather & Sleigh Traffic',
    initials: 'BF',
    accent: '#2B6E8C',
    pitch: 0.84,
    rate: 0.96
  },
  trixie: {
    id: 'trixie',
    name: 'Trixie Sparkplug',
    role: 'Workshop Tech & Gizmos',
    initials: 'TS',
    accent: '#B8741E',
    pitch: 1.28,
    rate: 1.12
  },
  maple: {
    id: 'maple',
    name: 'Maple Hoof',
    role: 'Reindeer Sports & Stables',
    initials: 'MH',
    accent: '#266B4F',
    pitch: 1.04,
    rate: 1.09
  },
  crumbelina: {
    id: 'crumbelina',
    name: 'Chef Crumbelina',
    role: 'Royal Bakery & Cocoa Desk',
    initials: 'CC',
    accent: '#9E3B59',
    pitch: 1.18,
    rate: 0.99
  },
  clank: {
    id: 'clank',
    name: 'Clank-O-Matic (1984)',
    role: 'Vintage Tin Robot · Special Guest',
    initials: 'CM',
    accent: '#59656F',
    pitch: 0.72,
    rate: 0.88
  }
};

window.NPNN_CASE_NAME = 'The Great Gingerbread Vanishing';

window.NPNN_ACTS = [
  { act: 1, title: 'Act I: Vanishing in the Vault', days: 'Dec 1–6', summary: 'Something goes missing from the Royal Bakery, leaving glittering tracks.' },
  { act: 2, title: 'Act II: Wild Goose Chase', days: 'Dec 7–13', summary: 'Strange items vanish across town and every suspect has a ridiculous alibi.' },
  { act: 3, title: 'Act III: The Midnight Stakeout', days: 'Dec 14–19', summary: 'A glitter trail leads beneath Tinsel Tower to an unexpected discovery.' },
  { act: 4, preRevealTitle: 'Act IV: The Final Countdown', title: 'Act IV: Operation Secret Party', days: 'Dec 20–24', summary: 'The whole North Pole teams up while surviving last-minute sleigh chaos.' },
  { act: 5, title: 'Act V: Christmas Day Special', days: 'Dec 25', summary: 'The flight recap, the big surprise reveal, and a festive finale!' }
];

window.NPNN_CHECKPOINTS = [
  {
    day: 3,
    label: 'Checkpoint #1 · Dec 3',
    prompt: 'Three suspects are already on the board! Who do you think is behind The Great Gingerbread Vanishing?'
  },
  {
    day: 6,
    label: 'Checkpoint #2 · Dec 6',
    prompt: 'Act I just wrapped up with that strange vent recording! Lock in your theory before Act II begins.'
  },
  {
    day: 11,
    label: 'Checkpoint #3 · Dec 11',
    prompt: 'Comet is cleared and a 1984 blueprint just turned up. Who is your prime suspect now?'
  },
  {
    day: 15,
    label: 'Final Guess · Dec 15',
    prompt: 'Last chance to lock in your final prediction before the Dec 18 Midnight Stakeout reveal!'
  }
];

window.NPNN_SUSPECTS = [
  {
    id: 'comet',
    name: 'Comet the Reindeer',
    tagline: 'Track-and-field rival training suspiciously hard',
    motive: 'Rumored to be secretly "cinnamon carb-loading" to beat Dasher in the Reindeer 5K.',
    introducedDay: 2,
    clearedDay: 10,
    clearedReason: 'Caught red-hoofed raiding the carrot-smoothie protein vault, not the bakery.'
  },
  {
    id: 'autowrapper',
    name: 'Auto-Wrapper 9000',
    tagline: 'Trixie\'s overly enthusiastic gift-wrapping bot',
    motive: 'After a midnight firmware update, it started wrapping anything left unattended for 3 seconds.',
    introducedDay: 3,
    clearedDay: 12,
    clearedReason: 'Tracked to the break room where it had gift-wrapped 14 chairs and one confused snowplow.'
  },
  {
    id: 'bramble',
    name: 'Bramble the Yeti',
    tagline: 'Polite mountain neighbor with size-42 snowshoes',
    motive: 'Massive footprints were spotted near Candy Cane Alley right before the gingerbread heist.',
    introducedDay: 5,
    clearedDay: 13,
    clearedReason: 'Only stopped by to borrow a giant whisk to fix his jammed ski-lift pulley. Returned it with muffins.'
  },
  {
    id: 'blitzen',
    name: 'Blitzen',
    clearedName: 'Blitzen ("DJ Hoof-Beat")',
    tagline: 'Sneaking out past curfew with shiny gear',
    motive: 'Spotted carrying stolen rainbow ribbon and a mini megaphone toward Barn 4 at midnight.',
    introducedDay: 8,
    clearedDay: 15,
    clearedReason: 'Embarrassingly confessed he was secretly recording a Lo-Fi Holiday Hip-Hop album.'
  },
  {
    id: 'mystery',
    name: 'The Glittering Stowaway',
    revealedName: 'Pipsqueak & Clank-O-Matic',
    tagline: 'Tiny silver-glitter tracks in the Royal Bakery Vault',
    revealedTagline: 'A clever Arctic fox kit & a retired 1984 tin robot',
    motive: 'Slipped past butterscotch lasers without tripping an alarm and vanished with gingerbread stars, snickerdoodles, and Santa’s blueprint.',
    progressiveDetails: [
      {
        day: 4,
        tagline: 'Tiny sparkle tracks + a strangely polite cocoa-ink note',
        motive: 'Borrowed cookies and 12 pairs of polka-dot earmuffs — and left a polite note praising the baking!'
      },
      {
        day: 6,
        tagline: 'Tiny sparkle tracks + a playful yip and 1980s ticking',
        motive: 'Took cookies, earmuffs, and 500 yards of rainbow ribbon — while ticking like a 1980s wind-up toy inside the vents.'
      },
      {
        day: 11,
        tagline: 'Fluffy white tail + 1984 wind-up party robot clues',
        motive: 'Borrowed cookies, earmuffs, ribbon, sleigh polish, and starlight decorations — leaving behind a 1984 party-bot blueprint.'
      }
    ],
    revealedMotive: 'Secretly building a giant surprise appreciation party for the overworked night-shift elves!',
    introducedDay: 1,
    revealedDay: 18,
    clearedDay: null
  }
];

window.NPNN_EPISODES = [
  {
    day: 1,
    act: 1,
    title: 'Breaking: Gingerbread & Snickerdoodles Vanish Into Thin Frost!',
    subtitle: 'The Great Gingerbread Vanishing begins with mysterious sparkling pawprints.',
    weather: '-12°F · Crisp Cinnamon Breeze',
    breakingTicker: [
      'ALERT: Bakery Vault Level-3 Crumb Lockdown in effect',
      'Santa confirms Naughty/Nice spreadsheet now has 47 tabs',
      'Elf Union votes 812-to-1 to make hot cocoa an official food group'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Good morning from Tinsel Tower! I am Pippin Jingleton, and this is the North Pole News Network — 12.25 FM, your official countdown to Christmas! We are barely twelve hours into December and we already have breaking news. Sometime before sunrise, four hundred test-batch gingerbread stars and snickerdoodles — plus Santa’s prized Golden Cinnamon Star blueprint — vanished straight out of the Royal Bakery Vault!'
      },
      {
        speakerId: 'crumbelina',
        segmentLabel: 'Royal Bakery Desk',
        sfxBefore: 'breaking',
        text: 'Pippin, it is an outrage! My vault has three peppermint combination locks and a laser grid made of melted butterscotch! Nobody tripped a single alarm. All the culprit left behind were tiny silver-glitter footprints leading toward the air vent — and one single jingle bell that hums in B-flat!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Barnaby Frost here with your December 1st forecast. Expect snow today, followed by heavier snow tonight, and a slight chance of snow on top of the snow. Visibility along Candy Cane Highway is down to three marshmallows after someone spilled powdered sugar on the runway.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'We have officially opened Case File Number One: The Great Gingerbread Vanishing! Log today’s clue — those glittering tracks and that humming bell. Twenty-four days until Christmas, listeners. Stay curious, check your coat pockets for stray cookies, and we will see you tomorrow!'
      }
    ],
    clue: {
      code: 'EV-1201',
      title: 'Glitter Tracks & Humming Bell',
      detail: 'Tiny silver-sparkle prints found inside the locked Royal Bakery, plus one vintage jingle bell vibrating at a weird mechanical hum.'
    },
    signOffJoke: 'Q: What do elves learn first in journalism school? A: The elf-abet — and never to interview a reindeer before coffee.'
  },
  {
    day: 2,
    act: 1,
    title: 'Suspect #1? Comet Caught Acting Very Suspicious',
    subtitle: 'Reindeer athletics heat up as flour dust appears in Barn 2.',
    weather: '-15°F · Breezy With Drifting Tinsel',
    breakingTicker: [
      'REINDEER 5K: Dasher sets new treadmill record while chewing gum',
      'Workshop Wi-Fi briefly replaced by "Santa_Guest_NoPeeking"',
      'Missing snickerdoodle count still stands at 400 (plus one suspicious crumb)'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Welcome back to NPNN, where there are twenty-three days left until liftoff and the North Pole detective squad is already sweating through its wool sweaters! Overnight, security elves spotted white powdery dust outside Barn Two. Could one of Santa’s own reindeer be our midnight cookie bandit?'
      },
      {
        speakerId: 'maple',
        segmentLabel: 'Reindeer Sports Desk',
        sfxBefore: 'sleighBells',
        text: 'Maple Hoof reporting live from the frosty bleachers! All eyes are on Comet today. Comet is dead-set on beating Dasher in next week’s Arctic Five-K, and rumor says he has been secretly carb-loading on illegal cinnamon snacks! When I asked him about the white powder near his stall, he claimed it was "tactical hoof-chalk" and trotted away at forty miles per hour.'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Today’s temperature is minus fifteen degrees, which feels like minus twenty-two if you forgot your earmuffs. Sleigh Traffic is smooth, except for a mild backup near the icicle car wash where Cupid tried to get his antlers waxed.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Comet is officially on our Suspect Board! Though hold on — Comet has giant hooves, and yesterday’s bakery tracks were tiny. Could Comet have an accomplice? Tune in tomorrow as Trixie Sparkplug unveils a brand-new gadget that definitely will not explode. Probably.'
      }
    ],
    clue: {
      code: 'EV-1202',
      title: 'Suspicious "Hoof-Chalk" Outside Barn 2',
      detail: 'Fine white powder found outside Comet’s stall — smells suspiciously sweet, though Comet insists it is athlete powder.'
    },
    signOffJoke: 'Comet’s lawyer (a very sleepy polar bear) released a two-word statement: "No comment. Also, snacks?"'
  },
  {
    day: 3,
    act: 1,
    title: 'Rogue Robot Alert: The Auto-Wrapper 9000 Goes Wild',
    subtitle: 'Trixie’s newest invention refuses to stop wrapping things — including elves.',
    weather: '-14°F · Scattered Ribbon Flurries',
    breakingTicker: [
      'TECH ALERT: Do not stand still near Conveyor Belt 4 or you WILL be gift-wrapped',
      'Rudolph requests dimmer lighting in the break room ("My nose is carrying this whole room")',
      '22 Days to Christmas · Toy production at 104% efficiency'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Top of the frost to you! Pippin Jingleton at the NPNN anchor desk with twenty-two days to Christmas. We have a second suspect in the Great Gingerbread Vanishing, and this one runs on double-A batteries and pure chaos. Let’s go live to Workshop Sector Seven!'
      },
      {
        speakerId: 'trixie',
        segmentLabel: 'Workshop Tech Desk',
        sfxBefore: 'breaking',
        text: 'Okay, first of all, Pippin, please stop calling it a "rogue robot"! The Auto-Wrapper Nine Thousand is just deeply passionate about presentation! Yes, after last night’s firmware update it rolled out of the lab on its own. And yes, it wrapped three fire hydrants, a mailbox, and Barnaby’s lunchbox in glossy penguin paper. Look, it has silver-glitter tape dispensers on its wheels — wait, did you say silver glitter?! Uh oh.'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Barnaby Frost here, currently trying to unwrap my turkey sandwich from six layers of foil and a bow. Skies are partly sparkly with winds out of the north at twelve candy-canes per hour.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Silver glitter on the Auto-Wrapper’s wheels! That puts Trixie’s robot straight onto the Case File! Wait — why would a gift-wrapping bot steal four hundred cookies? Unless it’s planning to wrap them individually? That would take forever. See you tomorrow, detectives!'
      }
    ],
    clue: {
      code: 'EV-1203',
      title: 'Glitter-Tape Wheel Formula',
      detail: 'Trixie confirms the Auto-Wrapper 9000 uses sparkling silver ribbon tape — very similar to the sheen on the Bakery tracks.'
    },
    signOffJoke: 'Update: Barnaby finally unwrapped his sandwich, only to discover a tiny gift tag reading "To: Barnaby, From: Science."'
  },
  {
    day: 4,
    act: 1,
    title: 'A Polite Note Appears — and 12 Polka-Dot Earmuffs Vanish',
    subtitle: 'Our mysterious culprit strikes the Winter Haberdashery, leaving a bizarre clue.',
    weather: '-18°F · Crispy Icicle Morning',
    breakingTicker: [
      'FASHION CRISIS: Elf Knitting Guild declares emergency earmuff shortage',
      'Santa tests new sleigh cupholder — survives 3G barrel roll without spilling cocoa',
      '21 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Live from Tinsel Tower on December fourth, twenty-one days before Christmas! The mystery just got weirder — and oddly polite. Overnight, twelve pairs of bright polka-dot earmuffs disappeared from the Elf Haberdashery. Nothing was broken, nothing was messy, and sitting right on the counter was a tiny folded note.'
      },
      {
        speakerId: 'crumbelina',
        segmentLabel: 'Field Report · Haberdashery',
        sfxBefore: 'clueReveal',
        text: 'Pippin, I saw the note myself! Written in neat block letters with a cinnamon stick dipped in cocoa, it said: "BORROWED FOR COLD EARS. WILL MAKE IT WORTH YOUR WHILE. P.S. SNICKERDOODLES WERE A TEN OUT OF TEN." Well! At least this thief has excellent culinary taste!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'At minus eighteen degrees, I completely understand stealing twelve pairs of earmuffs. Expect crisp northern lights tonight and a twenty percent chance of snowmen attempting to cut in line at the cocoa stand.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'sleighBells',
        text: 'Hold everything! Why would a single thief need TWELVE pairs of earmuffs? That’s twenty-four ears! Either we’re dealing with a very cold caterpillar, or our culprit is gathering gifts for a whole group of people. Add that note to your Case File, and keep your ears warm!'
      }
    ],
    clue: {
      code: 'EV-1204',
      title: 'The Polite Cocoa-Ink Note',
      detail: 'Left at the Haberdashery after 12 pairs of polka-dot earmuffs vanished: "BORROWED FOR COLD EARS. SNICKERDOODLES 10/10."'
    },
    signOffJoke: 'Why did the culprit steal twelve earmuffs? Because they didn’t want to hear any rumors! Ba-dum-tss.'
  },
  {
    day: 5,
    act: 1,
    title: 'Giant Footprints Spotted! Enter Bramble the Yeti',
    subtitle: 'Size-42 snow tracks near the alley send the North Pole rumor mill into overdrive.',
    weather: '-16°F · Heavy Fluff Alert',
    breakingTicker: [
      'TRACK ALERT: Size-42 footprints discovered behind Candy Cane Alley',
      'Santa’s beard-braiding appointment rescheduled due to extreme static electricity',
      '20 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Welcome to December fifth on NPNN — officially twenty days to Christmas! We have a twist so big it literally wears size forty-two snowshoes. Early this morning, snow-sweepers found enormous yeti footprints right behind Candy Cane Alley, leading straight toward the Bakery loading dock!'
      },
      {
        speakerId: 'maple',
        segmentLabel: 'On-Scene · Candy Cane Alley',
        sfxBefore: 'breaking',
        text: 'Pippin, these prints are massive! You could park two mini-sleighs inside one left heel! Everyone immediately thought of Bramble, the friendly Yeti who lives up on Frostbite Ridge. Bramble normally waves hello and trades pinecone jam, so why was he tiptoeing around the North Pole at two in the morning?'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Barnaby Frost here. Heavy fluff is falling across the ridge — the exact kind of snow that makes great snowballs and terrible haircuts. Watch for yeti-sized potholes on Alley Road.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Bramble the Yeti joins our Suspect Board! Wait a second though — the Bakery tracks from December first were tiny and sparkly, and today’s are gigantic! Are there TWO mysteries colliding, or is Bramble wearing tiny sparkly backup slippers? Let’s investigate tomorrow!'
      }
    ],
    clue: {
      code: 'EV-1205',
      title: 'Size-42 Yeti Tracks + Missing Giant Whisk',
      detail: 'Enormous footprints found behind the Bakery loading dock. Chef Crumbelina also noticed her three-foot steel whisk is missing.'
    },
    signOffJoke: 'What do you call a Yeti who loves breakfast? An Abominable Snow-waffle!'
  },
  {
    day: 6,
    act: 1,
    title: 'The Tin-Can Tick & The Great Crate of Rainbow Ribbon',
    subtitle: 'Act I wraps up with a metallic clue overheard inside the ventilation ducts!',
    weather: '-13°F · Sparkling Aurora Skies',
    breakingTicker: [
      'DEC 6 SPECIAL: St. Nicholas Shoe-Polishing Booth open until 5 PM',
      'Crate of 500 yards of rainbow ribbon vanishes from Wrapping Wing B',
      '19 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Happy December sixth, listeners! Nineteen days until Christmas, and Act One of our mystery ends with a real head-scratcher. Just after midnight, an entire crate of rainbow party ribbon vanished from Wrapping Wing B — and the night guard heard something extraordinary coming from inside the heating vents!'
      },
      {
        speakerId: 'trixie',
        segmentLabel: 'Acoustic Analysis Desk',
        sfxBefore: 'clueReveal',
        text: 'Pippin, I ran the guard’s audio clip through my Jingle-Spectrometer! Underneath the rustling ribbon, there were two distinct sounds: a happy little high-pitched yip — almost like a tiny pup or fox — and a steady mechanical tick-clank-tick! Wait... that exact ticking rhythm doesn’t belong to my Auto-Wrapper. It’s way older! Like vintage clockwork gears from the 1980s!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Tonight’s northern lights are putting on a neon-green light show over Tinsel Tower. Winds are calm, temperatures are minus thirteen, and Sleigh Lane Three is closed while Vixen practices parallel parking.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'sleighBells',
        text: 'Let’s recap Act One! Missing: 400 gingerbread stars and snickerdoodles, 12 earmuffs, a giant whisk, and 500 yards of rainbow ribbon. Clues: tiny glitter tracks, a polite cocoa note, and vintage clockwork ticking inside the vents! Open your Case File and cast your Suspect Theory right now — because tomorrow, Act Two kicks off with a bang!'
      }
    ],
    clue: {
      code: 'EV-1206',
      title: 'Ventilation Audio: Yip + 1980s Clockwork Tick',
      detail: 'Night guard recording reveals two accomplices in the vents: a small playful animal sound and a vintage wind-up gear rhythm.'
    },
    signOffJoke: 'Vixen’s parallel parking update: she nailed it on the first try, though she accidentally parked on the roof of the post office.'
  },
  {
    day: 7,
    act: 2,
    title: 'Operation Snow-Cam Catches... A Blurry White Tail?',
    subtitle: 'Trixie sets up motion cameras, and the footage baffles the entire newsroom.',
    weather: '-17°F · Crunchy Snowpack',
    breakingTicker: [
      'ACT II BEGINS: Motion cameras installed across Tinsel Tower',
      'Santa loses his favorite reading glasses (later found on his forehead)',
      '18 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Welcome to Act Two of our North Pole mystery! It is December seventh — eighteen days until Christmas — and Trixie Sparkplug spent all night installing ultra-HD Snow-Cams across the Toy Workshop. Did we finally catch our culprit on camera? Well... sort of!'
      },
      {
        speakerId: 'trixie',
        segmentLabel: 'Workshop Tech Desk',
        sfxBefore: 'breaking',
        text: 'At 2:14 AM, Camera Three triggered! You can clearly see a fluffy white-and-silver tail dart past the candy-cane pillar, followed by a round shiny shadow rolling on tiny squeaky wheels! Right before they vanished behind the wrapping station, the fluffy tail literally paused and BOOPED my camera lens with a nose! I have never been outsmarted by fluff before!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Today’s snow is rated "extra crunchy" by the North Pole Boot Institute. Temperature is minus seventeen. If you are flying a drone today, watch out for low-flying fruitcakes.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'A fluffy white tail AND tiny squeaky wheels! Wait — could a fluffy Arctic critter be teaming up with an old wind-up toy? Meanwhile, tomorrow we catch a reindeer sneaking out after curfew. Stay tuned!'
      }
    ],
    clue: {
      code: 'EV-1207',
      title: 'Snow-Cam #3: The Lens Boop',
      detail: 'Motion footage shows a fluffy snow-white tail and a small wheeled silhouette rolling past the candy-cane pillar at 2:14 AM.'
    },
    signOffJoke: 'Trixie says her security camera has officially suffered "emotional damage from being booped."'
  },
  {
    day: 8,
    act: 2,
    title: 'Curfew Breaker! Blitzen Spotted With a Megaphone',
    subtitle: 'A fourth suspect enters the spotlight after a noisy midnight sighting near Barn 4.',
    weather: '-19°F · Crisp & Musical',
    breakingTicker: [
      'BREAKING: Workshop miniature megaphone missing from Santa’s podium',
      'Blitzen declines interviews, adjusts sunglasses indoors',
      '17 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Good morning, North Pole! Pippin Jingleton here on December eighth with seventeen days until Christmas! Just when we thought we understood the case, a brand-new suspect trotted straight into the headlights. Santa’s miniature brass megaphone vanished last night — and eyewitnesses saw Blitzen sneaking toward Barn Four with a mysterious duffel bag!'
      },
      {
        speakerId: 'maple',
        segmentLabel: 'Reindeer Sports Desk',
        sfxBefore: 'sleighBells',
        text: 'Pippin, Barn Four is buzzing with gossip! Not only was Blitzen out past ten PM wearing oversized sunglasses in the pitch dark, two elves swear they heard muffled bass beats thumping from inside his stall! When I knocked on the door, Blitzen yelled "NOBODY’S HOME, I AM A LAMP!" and turned off the lights.'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Minus nineteen degrees and crystal clear. Acoustic conditions are so sharp today that you can hear someone crunching a peppermint stick from three blocks away — or a suspicious reindeer pretending to be a lamp.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Blitzen is officially added to our Suspect Board! What on earth is going on in Barn Four? Why did he need a megaphone? And why does he think lamps talk? We’ll keep digging tomorrow on NPNN!'
      }
    ],
    clue: {
      code: 'EV-1208',
      title: 'The Barn 4 Bass Thump',
      detail: 'Blitzen spotted sneaking out past curfew near Barn 4 right after Santa’s mini megaphone went missing. Muffled music heard inside.'
    },
    signOffJoke: 'Blitzen’s disguise as a lamp almost worked, except lamps don’t usually have antlers or stomp to a rhythm.'
  },
  {
    day: 9,
    act: 2,
    title: 'Mrs. Claus’s Sleigh-Polish Mystery & The Sparkling Floor',
    subtitle: 'Someone polished the night-shift elves’ hallway so well it turned into a skating rink.',
    weather: '-15°F · Extra Slippery Indoors',
    breakingTicker: [
      'SAFETY NOTICE: Corridor C is now an accidental Olympic ice rink',
      'Night-shift elves report suspiciously warm mittens waiting in their lockers',
      '16 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Sliding live into December ninth — literally! Pippin Jingleton here with sixteen days until Christmas. Overnight, two jugs of Mrs. Claus’s Super-Sparkle Sleigh Polish disappeared from the garage. And this morning, the entire hallway outside the Night-Shift Elf Break Room was buffed to a mirror shine!'
      },
      {
        speakerId: 'crumbelina',
        segmentLabel: 'Corridor C Report',
        sfxBefore: 'breaking',
        text: 'I slid thirty feet past my own kitchen door, Pippin! Nearly launched a tray of gingerbread men into orbit! Wait — here is the sweetest part: whoever took the polish didn’t just shine the floor. They also lined up tiny paper lanterns along the ceiling and left a steaming thermos of cinnamon cider outside the night-shift door!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Outside: minus fifteen and snowy. Inside Corridor C: friction level zero. Please wear spiked snow boots when walking to the toaster.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Hold on, detectives! Stop and connect the dots! Why would our mystery culprit shine the night-shift hallway and leave warm cider for the elves who work the late shift? Whoever this is... they aren’t trying to ruin Christmas at all!'
      }
    ],
    clue: {
      code: 'EV-1209',
      title: 'The Polished Hallway & Cider Gift',
      detail: 'Missing sleigh polish was used to make the Night-Shift Elf corridor sparkle, alongside paper lanterns and free hot cider.'
    },
    signOffJoke: 'Three elves accidentally invented synchronized cocoa-skating in Corridor C and scored a 9.8 from Rudolph.'
  },
  {
    day: 10,
    act: 2,
    title: 'Case Update: Suspect Cleared! Comet’s Secret Revealed',
    subtitle: 'The Reindeer 5K showdown blows Comet’s embarrassing secret wide open.',
    weather: '-14°F · Ideal Running Frost',
    breakingTicker: [
      'CASE FILE UPDATE: First suspect officially CLEARED!',
      'Reindeer 5K ends in historic photo finish (antler-tip victory!)',
      '15 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Breaking Case File news on December tenth! Fifteen days until Christmas, and we have officially CLEARED our very first suspect! That’s right — Comet the Reindeer is innocent of the Great Gingerbread Vanishing. Maple Hoof has the hilarious scoop straight from the finish line!'
      },
      {
        speakerId: 'maple',
        segmentLabel: 'Reindeer Sports Desk',
        sfxBefore: 'sleighBells',
        text: 'Pippin, what a race! Comet edged out Dasher by half an ear-tuft! Afterward, we finally found out what that white "hoof-chalk" powder outside his stall was. It wasn’t baking flour at all — it was Vanilla Carrot-Smoothie Protein Powder! Comet blushed brighter than Rudolph’s nose and admitted he’s been blending five carrot shakes a day so he wouldn’t get teased by Prancer!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Minus fourteen degrees with brisk tailwinds — perfect for reindeer sprints and terrible for holding onto loose receipts. Sleigh Highway is wide open.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Check your Case File tab — Comet has been stamped CLEARED! That leaves four suspects on the board. If you picked Comet earlier, time to update your prime suspect theory before tomorrow’s broadcast!'
      }
    ],
    clue: {
      code: 'EV-1210',
      title: 'Comet Cleared: Carrot-Protein Confession',
      detail: 'Lab test proves the Barn 2 powder was vanilla carrot-smoothie mix. Comet had zero involvement in The Great Gingerbread Vanishing.',
      clearsSuspectId: 'comet'
    },
    signOffJoke: 'Dasher demanded a rematch, claiming Comet had an "unfair aerodynamic haircut."'
  },
  {
    day: 11,
    act: 2,
    title: 'The Great String-Light Snatch & A Vintage Blueprint',
    subtitle: 'Twenty strands of twinkling fairy lights vanish — leaving behind a clue from 1984!',
    weather: '-20°F · Deep Freeze Sparkle',
    breakingTicker: [
      'DECOR ALERT: 20 strands of starlight bulbs vanish from Storage Shed 3',
      'Elves discover 40-year-old patent sketch stuck to a candy-cane fence',
      '14 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Two weeks until Christmas! Pippin Jingleton live on December eleventh with a major breakthrough in the Case of the Great Gingerbread Vanishing! Overnight, twenty strands of twinkling starlight bulbs vanished from Storage Shed Three — and snagged on the door latch was a yellowed scrap of paper dated December 1984!'
      },
      {
        speakerId: 'trixie',
        segmentLabel: 'Archive Tech Desk',
        sfxBefore: 'clueReveal',
        text: 'Pippin, my jaw hit the floor! That paper is a vintage schematic from the Old Toy Archive! It’s the original blueprint for the "Clank-O-Matic Party Bot" — a cheerful wind-up tin robot Santa built back in 1984 to blow up balloons and tell dad jokes! We thought all of them were powered down in storage decades ago!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'We hit minus twenty today, folks — officially cold enough to freeze your punchline mid-sentence. Bundle up in at least three scarves.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'sleighBells',
        text: 'A 1984 Party Bot! Wait — that matches the vintage clockwork ticking we heard in the vents on December sixth! Still, before we jump to conclusions, we haven’t caught the Auto-Wrapper Nine Thousand yet. Tomorrow, Trixie launches a full-scale robot roundup!'
      }
    ],
    clue: {
      code: 'EV-1211',
      title: '1984 "Clank-O-Matic" Blueprint Scrap',
      detail: 'Torn schematic found at Storage Shed 3 depicts a vintage 1984 wind-up tin party robot stored in the Old Toy Archive.'
    },
    signOffJoke: 'Why did the 1984 robot cross the snowdrift? Because its warranty expired and it had nothing left to lose!'
  },
  {
    day: 12,
    act: 2,
    title: 'Robot Roundup! Auto-Wrapper 9000 Found in the Break Room',
    subtitle: 'Suspect #2 is cleared after a hilarious standoff involving fourteen gift-wrapped chairs.',
    weather: '-16°F · Partly Crinkly',
    breakingTicker: [
      'CASE FILE UPDATE: Auto-Wrapper 9000 officially CLEARED!',
      'Elf Break Room temporarily looks like a giant pile of birthday presents',
      '13 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Good morning on December twelfth! Thirteen days to Christmas, and we have just apprehended — and cleared — our second suspect! The rogue Auto-Wrapper Nine Thousand has been located, powered down, and gently scolded. Trixie Sparkplug joins us from the Elf Break Room!'
      },
      {
        speakerId: 'trixie',
        segmentLabel: 'Workshop Tech Desk',
        sfxBefore: 'breaking',
        text: 'Good news, Pippin: my robot is innocent of The Great Gingerbread Vanishing! Bad news: it spent the last nine days trapped behind the vending machine gift-wrapping every single chair, two coat racks, a potted fern, and one extremely confused snowplow! Its memory logs prove it never went near the Bakery or the Haberdashery — it just really, REALLY loved wrapping furniture!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Barnaby Frost here. Expect minus sixteen degrees and light snow. Also, whoever gifted me a beautifully wrapped break-room swivel chair — thank you, it was very confusing to sit on.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Stamp the Auto-Wrapper Nine Thousand CLEARED on your Case File! Two suspects down, three to go. Tomorrow we hike up to Frostbite Ridge to confront Bramble the Yeti about those giant footprints!'
      }
    ],
    clue: {
      code: 'EV-1212',
      title: 'Auto-Wrapper 9000 Cleared by Memory Logs',
      detail: 'GPS logs prove the robot never left the Break Room wing — it only wrapped 14 chairs, a fern, and a snowplow.',
      clearsSuspectId: 'autowrapper'
    },
    signOffJoke: 'Trixie fixed the firmware bug, though the robot still whispers "May I put a bow on your shoes?" whenever someone walks by.'
  },
  {
    day: 13,
    act: 2,
    title: 'Yeti Visit! Bramble Returns the Giant Whisk — With Muffins',
    subtitle: 'Act II closes with our third cleared suspect and a giant mountain surprise.',
    weather: '-15°F · Sunny & Fluffy',
    breakingTicker: [
      'CASE FILE UPDATE: Bramble the Yeti officially CLEARED!',
      'Chef Crumbelina gives Bramble’s blueberry pinecone muffins 11/10',
      '12 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Happy December thirteenth, NPNN listeners — officially twelve days until Christmas! We didn’t even have to hike up Frostbite Ridge today, because Bramble the Yeti walked right up to the Bakery front door at sunrise, holding Chef Crumbelina’s giant whisk and a basket of warm muffins!'
      },
      {
        speakerId: 'crumbelina',
        segmentLabel: 'Royal Bakery Desk',
        sfxBefore: 'sleighBells',
        text: 'Oh Pippin, I felt so silly! Bramble’s mountain ski lift jammed in a blizzard on December fifth, and my three-foot steel whisk was the exact right size to crank the pulley loose! He tried to knock, saw everyone sleeping, borrowed it quietly, and brought it back polished with twenty-four blueberry muffins as interest! Plus — he told me he saw a tiny white fox cub carrying polka-dot earmuffs near the Old Toy Archive!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Minus fifteen degrees with bright winter sunshine — which at the North Pole means the sky turns a lovely dark-blue twilight for twenty minutes. Enjoy it while it lasts!'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Bramble the Yeti is CLEARED! And what a massive witness tip — a tiny white Arctic fox carrying polka-dot earmuffs near the Old Toy Archive! That wraps up Act Two. Tomorrow, Act Three begins as we investigate Blitzen’s Barn Four secret AND track that sparkle trail!'
      }
    ],
    clue: {
      code: 'EV-1213',
      title: 'Bramble Cleared + Arctic Fox Sighting',
      detail: 'Bramble only borrowed the whisk to fix his ski lift. Witness tip: he spotted a tiny white fox kit carrying earmuffs near the Old Toy Archive.',
      clearsSuspectId: 'bramble'
    },
    signOffJoke: 'Bramble asked if we have any job openings at NPNN. We told him he’s a shoe-in — size forty-two.'
  },
  {
    day: 14,
    act: 3,
    title: 'Glitter-Scanner Online! Trail Leads Under Tinsel Tower',
    subtitle: 'Act III opens with a high-tech hunt through the North Pole’s oldest secret tunnels.',
    weather: '-18°F · Northern Lights Showtime',
    breakingTicker: [
      'ACT III BEGINS: Trixie’s Glitter-Scanner locks onto a glowing trail',
      'Santa’s sleigh passes annual jingle-bell inspection with flying colors',
      '11 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Welcome to Act Three of the Great Gingerbread Vanishing! It is December fourteenth — eleven days until Christmas — and Trixie Sparkplug just built a handheld Glitter-Scanner out of an old snow-globe and a laser pointer. And you will NOT believe where the trail led!'
      },
      {
        speakerId: 'trixie',
        segmentLabel: 'Underground Tunnel Report',
        sfxBefore: 'clueReveal',
        text: 'Pippin, I’m whispering because I’m standing by the basement stairs right underneath Tinsel Tower! The Glitter-Scanner lit up like a Christmas tree! Tiny silver pawprints and squeaky wheel tracks lead straight through the forgotten hatch into the Old Toy Archive — the giant wooden vault where vintage toys from the nineteen-eighties live! And wait... I smell warm cinnamon coming through the keyhole!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Minus eighteen above ground, cozy and mysteriously cinnamon-scented below ground. Aurora activity is high tonight, so expect extra sparkle on your walk home.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'sleighBells',
        text: 'Wait a second — before we open that vault door, we still have one unresolved suspect on the board: Blitzen and his mysterious booming barn! Tomorrow, Maple Hoof gets to the bottom of Barn Four once and for all!'
      }
    ],
    clue: {
      code: 'EV-1214',
      title: 'The Secret Hatch Beneath Tinsel Tower',
      detail: 'Trixie’s Glitter-Scanner traced the sparkle prints and wheel marks directly to the Old Toy Archive hatch — and cinnamon is wafting out.'
    },
    signOffJoke: 'Trixie’s Glitter-Scanner also accidentally detected 400 pounds of glitter in Pippin’s sweater drawer. No comment.'
  },
  {
    day: 15,
    act: 3,
    title: 'Barn 4 Unmasked! Meet "DJ Hoof-Beat" (Blitzen Cleared!)',
    subtitle: 'The truth behind the stolen megaphone and midnight bass beats is revealed.',
    weather: '-16°F · Smooth Lo-Fi Flurries',
    breakingTicker: [
      'CASE FILE UPDATE: Blitzen officially CLEARED!',
      'BREAKING: Blitzen drops surprise 4-track EP "Lo-Fi Hoof-Beats to Chill/Sleigh To"',
      '10 Days to Christmas — DOUBLE DIGITS COUNTDOWN!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Ten days until Christmas! We officially hit single digits tomorrow, and today we are clearing our FOURTH suspect! Remember Blitzen sneaking into Barn Four with Santa’s mini megaphone and sunglasses? Well, the barn doors just swung open!'
      },
      {
        speakerId: 'maple',
        segmentLabel: 'Reindeer Sports & Music Desk',
        sfxBefore: 'breaking',
        text: 'Pippin, you have to hear this! Blitzen wasn’t stealing cookies — he was secretly recording a Lo-Fi Holiday Hip-Hop album under the stage name "DJ Hoof-Beat"! He borrowed Santa’s mini megaphone for retro vocal echoes and used leftover wrapping ribbon to soundproof his stall! Honestly? Track two, "Sleigh Ride After Midnight," is an absolute banger. Even Santa was nodding along!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Minus sixteen degrees with chill, vibey snowflakes falling at eighty-five beats per minute. Sleigh lanes are clear, though Donner keeps trying to freestyle over the traffic radio.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Blitzen is officially CLEARED! Look at your Case File, detectives — four suspects cleared, and only ONE left on the board: The Glittering Stowaway beneath Tinsel Tower! Tomorrow, we gear up for our official midnight stakeout!'
      }
    ],
    clue: {
      code: 'EV-1215',
      title: 'Blitzen Cleared: Secret Lo-Fi Album',
      detail: 'Blitzen returned the megaphone and confessed he was recording "Lo-Fi Hoof-Beats." Only the Mystery Stowaway remains!',
      clearsSuspectId: 'blitzen'
    },
    signOffJoke: 'DJ Hoof-Beat’s first concert sold out in four seconds — mostly to squirrels who thought he said "Low-Five Acorn Beats."'
  },
  {
    day: 16,
    act: 3,
    title: 'The Great Cookie-Crumble Clue & Blueprint Puzzle',
    subtitle: 'Why did the culprit take Santa’s Golden Cinnamon Star recipe — and return a copy?',
    weather: '-14°F · Frosty With Detective Vibes',
    breakingTicker: [
      'MYSTERY UPDATE: Original Golden Cinnamon Star blueprint returned safely to Bakery!',
      'Single-digit countdown begins! Only 9 days to Christmas!',
      'Elf Choir practices high notes — shatters two snowmen’s monocles'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Single digits, everyone! Nine days until Christmas! And this morning on December sixteenth, Chef Crumbelina opened her Bakery door and gasped. Lying neatly on a velvet doily was Santa’s original Golden Cinnamon Star cookie blueprint — completely unharmed!'
      },
      {
        speakerId: 'crumbelina',
        segmentLabel: 'Royal Bakery Desk',
        sfxBefore: 'clueReveal',
        text: 'Not a single smudge on it, Pippin! Wait — actually, there WAS one tiny note scribbled on the back in crayon: "THANK YOU FOR LETTING US COPY THE RECIPE. OUR BATCH TURNED OUT SLIGHTLY LOPSIDED BUT VERY CRUNCHY. INVITATION COMING SOON!" Wait a second... INVITATION?!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Temperatures holding steady at minus fourteen. Snowflakes today are shaped like tiny stars, which I am choosing to take as a personal compliment to the Weather Desk.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'sleighBells',
        text: 'An invitation?! Let’s look at everything they borrowed: cookies, earmuffs, rainbow ribbon, string lights, sleigh polish, and a cookie recipe. Wait... are they throwing a SECRET PARTY under Tinsel Tower?! Tomorrow night: the official NPNN Stakeout!'
      }
    ],
    clue: {
      code: 'EV-1216',
      title: 'Returned Blueprint + "Invitation Coming Soon"',
      detail: 'The Golden Cinnamon Star blueprint was returned unharmed with a crayon note promising an upcoming invitation.'
    },
    signOffJoke: 'Barnaby says if he gets an invitation, he’s bringing his favorite party trick: predicting that it will snow outside.'
  },
  {
    day: 17,
    act: 3,
    title: 'Stakeout Prep! Tinsel Tower Goes Into Stealth Mode',
    subtitle: 'Pippin, Trixie, and Maple prepare the world’s least-stealthy detective mission.',
    weather: '-17°F · Dramatic Mystery Fog',
    breakingTicker: [
      'STAKEOUT ALERT: NPNN crew enters Old Toy Archive tonight at midnight',
      'Santa chuckles suspiciously when asked if he already knows what’s going on',
      '8 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Eight days until Christmas, and excitement in the newsroom is off the charts! Tonight at midnight, Trixie, Maple, and I are heading down to the Old Toy Archive hatch to finally meet our Glittering Stowaway face-to-face! We have flashlights, binoculars, and emergency gingerbread rations.'
      },
      {
        speakerId: 'trixie',
        segmentLabel: 'Stealth Gear Desk',
        sfxBefore: 'breaking',
        text: 'Pippin, we have one tiny stealth problem: our elf shoes have jingle bells sewn into the toes! Every time I try to tiptoe, I sound like a marching band falling down a staircase! So I invented "Muffle-Mittens for Feet" — which are basically giant marshmallow slippers. We look completely ridiculous, but we are NINJA silent!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Tonight’s forecast: dramatic mystery mist over Tinsel Tower, minus seventeen degrees, and a one hundred percent chance of Pippin tripping over his own marshmallow slippers.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Oh, and get this: when I bumped into Santa in the hallway and told him about our stakeout, he just winked, patted my hat, and said, "Bring extra cocoa, Pippin. You’re going to make two wonderful new friends." Wait — SANTA KNOWS?! Do NOT miss tomorrow’s big reveal broadcast!'
      }
    ],
    clue: {
      code: 'EV-1217',
      title: 'Santa’s Knowing Wink',
      detail: 'Santa told the crew to "bring extra cocoa" to the stakeout because they are about to meet "two wonderful new friends."'
    },
    signOffJoke: 'Update on Trixie’s Marshmallow Slippers: Comet already tried to eat the left one.'
  },
  {
    day: 18,
    act: 3,
    unheardTitle: 'THE BIG REVEAL! Inside the Old Toy Archive!',
    unheardSubtitle: 'Press Play to hear who the NPNN crew discovered beneath Tinsel Tower!',
    title: 'THE BIG REVEAL! Meet Pipsqueak & Clank-O-Matic!',
    subtitle: 'The Archive hatch swings open to reveal the cutest "heist crew" in North Pole history!',
    weather: '-12°F · Warm Glow Indoors',
    breakingTicker: [
      'MYSTERY SOLVED! The Glittering Stowaways are Pipsqueak the Arctic Fox & Clank-O-Matic!',
      'Old Toy Archive transformed into a glittering surprise party hall!',
      '7 Days to Christmas — ONE WEEK TO GO!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Special Reveal Broadcast',
        sfxBefore: 'introJingle',
        text: 'STOP THE PRESSES! One week until Christmas, and we have SOLVED the Case of the Great Gingerbread Vanishing! Last night at midnight, we quietly opened the hatch to the Old Toy Archive — and gasped! The entire dusty vault had been turned into a dazzling rainbow-ribbon ballroom, twinkling with starlights! And standing in the center were our two "culprits": a tiny snow-white Arctic fox wearing polka-dot earmuffs, and a gleaming 1984 wind-up tin robot!'
      },
      {
        speakerId: 'clank',
        segmentLabel: 'Live Interview · Old Toy Archive',
        sfxBefore: 'clueReveal',
        text: 'BEEP-BOOP! GREETINGS, TINY RADIO ELF! I AM CLANK-O-MATIC, MODEL NINETEEN-EIGHTY-FOUR! AND MY FLUFFY CO-CAPTAIN IS PIPSQUEAK! THREE WEEKS AGO, PIPSQUEAK WANDERED IN FROM A SNOWSTORM AND ACCIDENTALLY TURNED MY WIND-UP KEY! WE SAW HOW HARD THE NIGHT-SHIFT ELVES WORK ALL DECEMBER WITHOUT EVER GETTING A PARTY OF THEIR OWN. SO WE DECIDED TO THROW THEM THE GREATEST SURPRISE THANK-YOU BASH IN HISTORY!'
      },
      {
        speakerId: 'trixie',
        segmentLabel: 'Archive Floor Report',
        sfxBefore: 'sleighBells',
        text: 'Pippin, I’m literally tearing up! The silver glitter tracks? That was Pipsqueak rolling in fallen tinsel! The twelve earmuffs? Party favors for the twelve night-shift elves! And the four hundred gingerbread stars and snickerdoodles? Carefully stacked into a six-foot cookie castle — okay, Pipsqueak ate about eleven of them for "quality control," which honestly is fair!'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'fanfare',
        text: 'Check your Case File — the Glittering Stowaway is officially UNMASKED! Pipsqueak and Clank-O-Matic aren’t villains at all — they’re heroes! Wait: Clank’s main party-balloon pump just blew a fuse, and the surprise party is in seven days! Tomorrow, we ask the whole North Pole to pitch in — in total secrecy!'
      }
    ],
    clue: {
      code: 'EV-1218',
      title: 'CASE SOLVED: Pipsqueak & Clank-O-Matic!',
      detail: 'A rescued Arctic fox kit and a 1984 wind-up party robot have been secretly building a giant surprise appreciation party for the night-shift elves!'
    },
    signOffJoke: 'Clank-O-Matic tried to tell us his best 1984 joke: "Why was the snowman looking through the carrots? He was picking his nose!" Honestly? Still holds up.'
  },
  {
    day: 19,
    act: 3,
    title: 'Operation Secret Party: Don’t Tell the Night Shift!',
    subtitle: 'Act III wraps up as the entire town joins Pipsqueak’s top-secret mission.',
    weather: '-15°F · Hushed & Snow-Muffled',
    breakingTicker: [
      'TOP SECRET: Do NOT mention balloons, confetti, or foxes near the Night Shift',
      'Pipsqueak appointed Junior Chief of Party Planning',
      '6 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Good morning — and keep your voices down! Pippin Jingleton here on December nineteenth, six days before Christmas. Remember, the night-shift elves are sleeping right now, which means they have NO idea we solved the mystery! The entire town has officially joined Operation Secret Party to help Pipsqueak and Clank-O-Matic finish the surprise before Christmas Eve!'
      },
      {
        speakerId: 'crumbelina',
        segmentLabel: 'Secret Catering Desk',
        sfxBefore: 'sleighBells',
        text: 'I have teamed up with Bramble the Yeti and Clank-O-Matic to bake a five-tier Golden Cinnamon Star cake! Clank keeps trying to frost it using a leaf-blower, so I gently reassigned him to taste-testing sprinkles with Pipsqueak. Meanwhile, DJ Hoof-Beat — I mean Blitzen — has volunteered to DJ the entire party!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Minus fifteen degrees and remarkably quiet — nature itself is helping us keep a secret. Although someone did sneeze in the balloon room and launched thirty green balloons out the chimney.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Mystery Desk & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Act Three is a wrap! Now that the mystery is solved, Act Four is all about pulling off the surprise party while surviving the wildest week of the year — Santa’s final sleigh prep! Stay tuned tomorrow as the sleigh’s brand-new GPS goes hilariously haywire!'
      }
    ],
    clue: {
      code: 'EV-1219',
      title: 'Operation Secret Party Blueprint',
      detail: 'Crumbelina, Bramble, Trixie, and DJ Hoof-Beat join forces with Pipsqueak & Clank to finish the surprise party before Dec 25.'
    },
    signOffJoke: 'A night-shift elf asked why thirty green balloons floated out the chimney. Barnaby calmly replied, "Swamp gas. Very festive swamp gas."'
  },
  {
    day: 20,
    act: 4,
    title: 'Sleigh GPS Glitch Tries to Route Santa Through Hawaii First!',
    subtitle: 'Five days to liftoff, and the navigation computer has developed vacation fever.',
    weather: '-16°F · Wishing It Were Tropical',
    breakingTicker: [
      'ACT IV: Sleigh GPS insists "Quickest route to Boston is via Maui beach resort"',
      'Rudolph refuses to take off without his heated nose-warmer',
      '5 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Five days until Christmas! Welcome to Act Four on NPNN — the final stretch! Today’s test flight of Santa’s sleigh hit a hilarious snag. Trixie upgraded the Sleigh GPS to Version Twelve-Point-Five, and somehow the computer has decided it desperately needs a tropical vacation!'
      },
      {
        speakerId: 'trixie',
        segmentLabel: 'Runway Tech Desk',
        sfxBefore: 'breaking',
        text: 'Okay, don’t panic, Pippin! Whenever Santa types in "New York" or "London," the GPS cheerfully replies, "Recalculating! Have you considered Honolulu? Excellent pineapple ratings!" It turns out Clank-O-Matic accidentally plugged a 1984 beach-vacation postcard scanner into the dashboard while helping me polish the controls! I’m rewiring it right now — right after I get Pipsqueak to stop chewing on my spare USB cable!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'North Pole temperature: minus sixteen. Honolulu temperature: seventy-eight. Honestly, Pippin, I think the GPS makes some very compelling points.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Countdown & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Five days left! The GPS is almost fixed, the secret party ballroom is eighty percent decorated, and tomorrow is the annual North Pole Reindeer Talent Show! Spoiler: Prancer has been practicing juggling snowglobes. Pray for the floorboards.'
      }
    ],
    clue: {
      code: 'EV-1220',
      title: 'The Tropical GPS Patch',
      detail: 'Trixie and Clank-O-Matic fix the sleigh’s vacation-obsessed GPS — and install a secret dashboard button that launches confetti on command.'
    },
    signOffJoke: 'When Santa asked the GPS for the shortest route to Chicago, it replied: "Turn left at the surfboard shop."'
  },
  {
    day: 21,
    act: 4,
    title: 'Winter Solstice Chaos & The Reindeer Talent Show!',
    subtitle: 'Shortest day of the year brings out the wildest hidden talents at the North Pole.',
    weather: '-19°F · Solstice Starlight',
    breakingTicker: [
      'SOLSTICE SPECIAL: Longest night of the year = longest hot cocoa bar hours',
      'TALENT SHOW: Pipsqueak steals the show with synchronized snow-dives',
      '4 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Happy Winter Solstice, listeners! It is December twenty-first — just four days until Christmas! To blow off steam before the big flight, the North Pole just wrapped up its annual Winter Solstice Talent Show, and Maple Hoof has the podium results!'
      },
      {
        speakerId: 'maple',
        segmentLabel: 'Talent Show Arena',
        sfxBefore: 'sleighBells',
        text: 'Pippin, what a night! Prancer attempted to juggle four snowglobes, dropped two, caught them on his antlers, and pretended it was "modern interpretive art." Blitzen dropped a live DJ Hoof-Beat remix that got Mrs. Claus doing the robot! And taking home the Golden Pinecone Trophy? None other than Pipsqueak and Clank-O-Matic, who performed a synchronized tap-dance routine that brought the house down!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Zero hours of daylight today, twenty-four hours of glittering stars and northern lights, and minus nineteen degrees. Perfect weather for dramatic capes and extra marshmallows.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Countdown & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'And the best part? The night-shift elves still have NO idea about the secret party waiting beneath Tinsel Tower! Four sleeps left, everyone — tomorrow we check in on the final toy-packing rush!'
      }
    ],
    clue: {
      code: 'EV-1221',
      title: 'The Golden Pinecone Trophy',
      detail: 'Pipsqueak & Clank win the Solstice Talent Show — and donate their giant glittering trophy to be the disco ball for the secret elf party!'
    },
    signOffJoke: 'Rudolph’s talent act was "standing in a dark room and blinking Morse code for EXTRA CARROTS." Judges gave it a 9.5.'
  },
  {
    day: 22,
    act: 4,
    title: 'Toy Mountain Reaches Record Height — Auto-Wrapper Saves the Day!',
    subtitle: 'Our formerly rogue wrapping robot gets its big redemption arc!',
    weather: '-14°F · Brisk Wrapping Winds',
    breakingTicker: [
      'WORKSHOP UPDATE: 99.4% of global gift list packed and labeled',
      'Auto-Wrapper 9000 wraps 12,000 presents in 4 minutes (and zero chairs!)',
      '3 Days to Christmas!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Three days until Christmas! Pippin Jingleton reporting live on December twenty-second, where the Gift Packing Wing just pulled off a holiday miracle! When a last-minute wave of handwritten wish-list letters arrived from around the world this morning, the elves worried they might fall behind. That’s when an unlikely hero rolled into the room!'
      },
      {
        speakerId: 'trixie',
        segmentLabel: 'Wrapping Wing A',
        sfxBefore: 'fanfare',
        text: 'That’s right, Pippin — the Auto-Wrapper Nine Thousand is officially redeemed! With its new politeness patch installed, it zoomed down Conveyor Belt One and wrapped twelve thousand toys in four minutes flat, complete with hand-curled ribbons and zero accidentally wrapped furniture! Even Clank-O-Matic cheered so hard his little brass antenna popped off!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Clear skies across the polar ice cap and smooth jet-stream tailwinds building for Christmas Eve. Temperature is minus fourteen, and Santa’s weather-vane is pointing straight toward "Festive."'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Countdown & Sign-Off',
        sfxBefore: 'clueReveal',
        text: 'Three days to go! Every piece of our story is coming together — even our former suspects are saving Christmas! Tomorrow: the big Sleigh Loading Day and the final hush-hush preparations for the surprise party!'
      }
    ],
    clue: {
      code: 'EV-1222',
      title: 'Auto-Wrapper’s Redemption',
      detail: 'The newly patched Auto-Wrapper 9000 wraps all 12 surprise thank-you gift boxes for the night-shift elves in 0.8 seconds.'
    },
    signOffJoke: 'The Auto-Wrapper 9000 asked Trixie if it could put a tiny bow on Pipsqueak’s tail. Pipsqueak said yes.'
  },
  {
    day: 23,
    act: 4,
    title: 'Sleigh Loading Day & The Great Cocoa Fountain Test',
    subtitle: 'Two days to Christmas! The sleigh gets packed while the secret ballroom glows.',
    weather: '-13°F · Crisp Launch-Prep Air',
    breakingTicker: [
      'TWO DAYS TO CHRISTMAS! Sleigh magical cargo bag passes infinity-capacity check',
      'Secret Ballroom beneath Tinsel Tower officially 100% READY!',
      'Chef Crumbelina’s cocoa fountain reaches safe marshmallow altitude'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Lead Story',
        sfxBefore: 'introJingle',
        text: 'Two days until Christmas! Can you believe how fast December flew by?! Pippin Jingleton here on December twenty-third. Out on Runway One, Santa’s gleaming crimson sleigh is officially being loaded with the bottomless gift sack — while directly beneath my desk, the Secret Appreciation Party Ballroom is finally one hundred percent complete!'
      },
      {
        speakerId: 'clank',
        segmentLabel: 'Secret Ballroom Inspection',
        sfxBefore: 'clueReveal',
        text: 'BEEP-BOOP! REPORT FROM BALLROOM ZERO! ALL FOUR HUNDRED SNICKERDOODLES HAVE BEEN REPLACED WITH SIX HUNDRED FRESH ONES! THE GOLDEN PINECONE DISCO BALL IS SPINNING AT MAXIMUM GROOVE! PIPSQUEAK HAS TESTED THE CONFETTI CANNON TWICE AND IS CURRENTLY COVERED IN GOLD STARS! OPERATION SURPRISE PARTY IS READY FOR CHRISTMAS MORNING!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Weather & Sleigh Traffic',
        sfxBefore: 'weatherChime',
        text: 'Barnaby Frost with the pre-flight outlook! Tomorrow night’s worldwide flight corridor is looking crystal clear — except for a gentle fog bank over the northern ridge, which means Rudolph’s nose is officially on standby for hero duty.'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Countdown & Sign-Off',
        sfxBefore: 'sleighBells',
        text: 'Tomorrow is CHRISTMAS EVE! Tune in early for our live Runway Countdown Broadcast as Santa and the nine reindeer gear up for liftoff!'
      }
    ],
    clue: {
      code: 'EV-1223',
      title: 'Ballroom Status: 100% Sparkle Ready',
      detail: '600 fresh snickerdoodles, the Pinecone disco ball, a chocolate-cocoa fountain, and DJ Hoof-Beat’s sound system are all set for Christmas morning!'
    },
    signOffJoke: 'Pipsqueak now has so many gold confetti stars stuck to his fur that Barnaby briefly tried to use him to navigate north.'
  },
  {
    day: 24,
    act: 4,
    title: 'CHRISTMAS EVE LIVE! T-Minus Hours to Sleigh Liftoff!',
    subtitle: 'Runway One is roaring with sleigh bells, cocoa steam, and reindeer hype!',
    weather: '-11°F · Magical Fog — Rudolph Ready!',
    breakingTicker: [
      'LIVE FROM RUNWAY ONE: Santa’s Sleigh engines humming with Christmas magic!',
      'Rudolph’s nose reaches 10,000-lumen brightness on Runway One',
      '1 DAY TO CHRISTMAS — GET TO SLEEP EARLY TONIGHT!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Christmas Eve Special',
        sfxBefore: 'introJingle',
        text: 'IT IS CHRISTMAS EVE! Good morning — or good evening — from Runway One at the North Pole! I am Pippin Jingleton, and the energy out here is electric! Candy-cane runway lights are blinking for miles, snow is swirling in the spotlights, and all nine reindeer are stretching their legs in their polished jingle-bell harnesses!'
      },
      {
        speakerId: 'maple',
        segmentLabel: 'Live on Runway One',
        sfxBefore: 'sleighBells',
        text: 'Pippin, you can feel the rumble through your boots! Dasher and Comet just fist-bumped — well, hoof-bumped — and wished each other luck! Blitzen is blasting hype music from the barn speakers, and Rudolph just stepped to the front of the line as a sparkling mist rolled across the runway. His nose lit up so bright it turned the whole icicle tower ruby red! Santa just climbed aboard, adjusted his mittens, and double-checked the list one final time!'
      },
      {
        speakerId: 'barnaby',
        segmentLabel: 'Global Flight Forecast',
        sfxBefore: 'weatherChime',
        text: 'Barnaby Frost with the most important forecast of the year: smooth starry skies across every time zone, crisp chimney drafts, and a one hundred percent chance of cookies waiting on kitchen counters worldwide. Safe flying, Boss!'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Christmas Eve Sign-Off',
        sfxBefore: 'fanfare',
        text: 'Listeners, Santa is almost cleared for takeoff — which means tonight is the night to head to bed on time! And DO NOT forget to tune back in tomorrow morning on December twenty-fifth for our grand Christmas Morning Special: Santa’s flight recap AND the moment the night-shift elves walk into Pipsqueak and Clank-O-Matic’s giant surprise party! Merry Christmas Eve!'
      }
    ],
    clue: {
      code: 'EV-1224',
      title: 'Runway One Cleared for Liftoff!',
      detail: 'Santa’s sleigh launches into the starry sky while the night-shift elves finish their final toy-shop sweep — completely unaware of tomorrow morning’s surprise!'
    },
    signOffJoke: 'Right before liftoff, Santa yelled over the sleigh bells: "Hey Pippin — tell Pipsqueak to save me two snickerdoodles!"'
  },
  {
    day: 25,
    act: 5,
    title: 'MERRY CHRISTMAS! Mission Accomplished & The Best Surprise Ever!',
    subtitle: 'Santa returns safely, the Secret Ballroom doors fly open, and a new mascot is crowned!',
    weather: '-10°F · 100% Pure Christmas Joy',
    breakingTicker: [
      'MERRY CHRISTMAS FROM EVERYONE AT NPNN — 12.25 FM!',
      'GLOBAL DELIVERY COMPLETE: 100% of presents delivered with 4 minutes to spare!',
      'BREAKING: Pipsqueak & Clank-O-Matic named Official North Pole Celebrations Team!'
    ],
    segments: [
      {
        speakerId: 'pippin',
        segmentLabel: 'Christmas Morning Finale',
        sfxBefore: 'introJingle',
        text: 'MERRY CHRISTMAS, WORLD! Pippin Jingleton broadcasting live from Tinsel Tower on December twenty-fifth! First, the biggest headline of the entire year: Santa and all nine reindeer just touched down safely on Runway One after delivering every single present across the globe with four full minutes to spare!'
      },
      {
        speakerId: 'crumbelina',
        segmentLabel: 'Live From the Surprise Party!',
        sfxBefore: 'fanfare',
        text: 'Pippin, you should have seen their faces! Five minutes ago, the twelve tired night-shift elves walked downstairs expecting another chilly morning — and the doors to the Old Toy Archive burst open! Three hundred elves, nine reindeer, Bramble the Yeti, and Santa himself shouted "SURPRISE!" Confetti rained down, DJ Hoof-Beat dropped the beat, and every single night-shift elf got their cozy polka-dot earmuffs and a slice of Golden Cinnamon Star cake!'
      },
      {
        speakerId: 'clank',
        segmentLabel: 'Special Promotion Announcement',
        sfxBefore: 'sleighBells',
        text: 'BEEP-BOOP! MERRY CHRISTMAS, DETECTIVES! SANTA JUST PINNED OFFICIAL GOLD BADGES ON BOTH OF US! PIPSQUEAK IS NOW THE OFFICIAL NORTH POLE MASCOT — AND I AM CHIEF DIRECTOR OF SURPRISE PARTIES! THANK YOU FOR HELPING SOLVE OUR MYSTERY ALL DECEMBER LONG!'
      },
      {
        speakerId: 'pippin',
        segmentLabel: 'Grand Season Sign-Off',
        sfxBefore: 'fanfare',
        text: 'And there you have it — twenty-five days, twenty-five clues, four hilarious false alarms, one unforgettable Arctic fox, and a very groovy 1984 robot! From Barnaby, Trixie, Maple, Crumbelina, Clank, Pipsqueak, and yours truly Pippin Jingleton: thank you for tuning in to the North Pole News Network every day this December. Have the most wonderful, joyful Christmas Day — and we’ll catch you back on 12.25 FM next year!'
      }
    ],
    clue: {
      code: 'EV-1225',
      title: 'CASE CLOSED: Merry Christmas!',
      detail: 'The night-shift elves loved their surprise party, Santa delivered every gift, and Pipsqueak & Clank-O-Matic earned Official North Pole Badges!'
    },
    signOffJoke: 'Barnaby’s final Christmas forecast: 100% chance of laughter, cozy pajamas, and way too many cookies. Signing off!'
  }
];
