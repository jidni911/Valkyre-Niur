export type StoryTheme =
  | 'Before'
  | 'The Fall'
  | 'The Street'
  | 'After';

export type ArtworkKey =
  | 'balcony'
  | 'emptyHook'
  | 'rainStreet'
  | 'wedding'
  | 'bookstore'
  | 'candle'
  | 'rooftop';

export interface StoryEntry {
  id: string;
  number: string;
  title: string;
  theme: StoryTheme;
  readTime: string;
  whisper: string;
  epigraph: string;
  paragraphs: string[];
  artworkKey: ArtworkKey;
}

export const ALL_STORIES: StoryEntry[] = [
  {
    id: 'yellow-chalk',
    number: '01',
    title: 'Numbers on the Balcony Rail',
    theme: 'Before',
    readTime: '2 min',
    whisper: 'Everyone in the building loved her laugh—and she had a whole wide sky mapped out in chalk.',
    epigraph: 'When life is easy, every chair around your table stays warm.',
    paragraphs: [
      'Before anything broke, Nuir was the easiest girl in the lane to love. Friends borrowed her clean notebooks before every exam. Aunties sent extra plates of pitha up the stairs just to hear her chat with her mother. Even the grumpy watchman saved the best newspaper page for her father whenever Nuir smiled on her way out the gate.',
      'Every Friday afternoon, she stood on their small second-floor balcony writing numbers along the iron railing with a stub of yellow chalk. Twenty-two: graduate with honors. Twenty-four: take Baba far from the dust and noise of Dhaka. Twenty-five: buy a big sunlit flat with tall shelves and never let her parents look worried again.',
      'Inside, her father laughed over a saucer of sweet milk tea while her mother called from the kitchen that the dal was burning because nobody listened. It was a small home with a clicking ceiling fan, yet everyone loved being near Nuir—and she truly believed that all those warm hands around them would still be there if the sky ever turned dark.',
    ],
    artworkKey: 'balcony',
  },
  {
    id: 'empty-hook',
    number: '02',
    title: 'The Empty Hook by the Door',
    theme: 'The Fall',
    readTime: '3 min',
    whisper: 'Everybody loved her smile—until the week her father fell sick and the room went empty.',
    epigraph: 'The hardest quiet is not an empty bank account. It is a phone that used to ring every day.',
    paragraphs: [
      'The first week her father collapsed near the gate, the flat stayed full of people. Neighbors brought oranges. Relatives squeezed onto the sofa holding her shoulder and saying, "Don’t worry at all, we are right here—just call us anytime."',
      'Then the weeks turned into months, and things began leaving the house quietly. First the old motorbike key from the brass hook beside the calendar. Then the extra dining chairs. One evening Nuir walked past her mother’s wardrobe and saw the red velvet bangle box open and flat. Nobody said a word about the gold traded inside a newspaper wrap to keep the roof over their heads.',
      'That was when the phone stopped ringing. The relatives who called her "our favorite girl" suddenly had busy offices and long traffic. The friends who loved sharing snacks with her stopped asking when she was free. Everyone still spoke warmly about Nuir from a safe distance—yet when morning actually arrived, nobody stood beside her at the door. Only her two small shoes waited by the mat.',
    ],
    artworkKey: 'emptyHook',
  },
  {
    id: 'five-hundred-mornings',
    number: '03',
    title: 'One Marigold in the Corner Bag',
    theme: 'The Street',
    readTime: '3 min',
    whisper: 'A year and a half of early checkups—alone through traffic, rain, and tired eyes.',
    epigraph: 'The people who loved her sent wishes. Only strangers saw her carrying the bag.',
    paragraphs: [
      'For a year and a half, the city woke up to Nuir’s footsteps before the corner stoves even lit. Every single morning she packed the thick brown report file, steadied her father down the narrow concrete stairs, and pushed through Farmgate traffic under wet clouds that felt too low.',
      'There was no cousin waiting at the clinic gate to take a turn. No friend calling to say, "I’ll hold the serial today, you go sleep." It was only Nuir, day after day. The one mercy came from strangers who did not even know her full name: Kamal bhai pouring half a cup of hot ginger tea without taking a coin on hard mornings, and the old rickshaw puller with the patched blue hood who stopped charging double fare when rain flooded the lane.',
      'Inside her worn shoulder bag, Nuir always tucked a single five-taka marigold from the bridge corner. Her father never asked why it was there. He just glanced down at the bright petal while waiting through another long morning—and Nuir kept smiling until her jaw forgot how tired it was.',
    ],
    artworkKey: 'rainStreet',
  },
  {
    id: 'the-wedding',
    number: '04',
    title: 'A Paper Cup at Someone Else’s Wedding',
    theme: 'The Street',
    readTime: '3 min',
    whisper: 'They still adored hugging her under bright lights—just not enough to show up on Tuesday.',
    epigraph: 'Warm words are cheap when the string lights are already paid for.',
    paragraphs: [
      'Everyone cheered when Nuir stepped through the decorated gate of her cousin’s wedding in her only ironed salwar kameez. Aunties pulled her into loud hugs, calling her sweet and pretty, telling the whole table how much they missed seeing her around.',
      'Three minutes later, over cold plates of polao, the same voices drifted into soft pity. Why hadn’t she finished her degree yet? Why did she look so thin and tired? "You should stop carrying so much by yourself," one uncle smiled warmly—before turning straight back to talk about his new car without once offering to help her carry anything.',
      'Nuir held her paper cup of borhani calmly with both hands. She hugged them back, smiled politely, and left before the music grew loud. Walking down the dark lane home, she realized something clean and sharp: being loved by everyone means nothing when you still have to fight every storm alone.',
    ],
    artworkKey: 'wedding',
  },
  {
    id: 'nine-oclock-tuition',
    number: '05',
    title: 'The Marble Floor on Road Twelve',
    theme: 'The Street',
    readTime: '3 min',
    whisper: 'She worked late behind closed white gates while friends remembered her only in old photos.',
    epigraph: 'She walked past the bookstore window without slowing down.',
    paragraphs: [
      'To pay rent and keep the medicine tins full, Nuir rode three crowded bus stops to tutor a careless rich teenager behind white iron gates and humming marble halls. Every evening the boy scrolled his phone twenty minutes past the hour while she sat quietly on a stiff dining chair waiting for him to open his book.',
      'Nobody asked if she had eaten. Sometimes his mother forgot the envelope on the first of the month, making Nuir stand awkwardly beside the shoe rack asking softly for money she had already earned. On the ride back she squeezed onto the wet ladies’ seat clutching folded hundred-taka notes inside her fist.',
      'Her bus always passed a glowing bookstore she used to visit every weekend with old friends. Now she kept her eyes straight ahead on the fogged glass, bought two warm loaves of bread at the lane bakery, and carried the whole evening up the stairs by herself.',
    ],
    artworkKey: 'bookstore',
  },
  {
    id: 'load-shedding',
    number: '06',
    title: 'Candle on a Saucer',
    theme: 'The Fall',
    readTime: '3 min',
    whisper: 'Then her mother fell sick too—and the whole block dropped into black silence.',
    epigraph: 'She looked around the dark room and finally stopped waiting for a knock on the door.',
    paragraphs: [
      'Just when her father finally started sitting upright by himself again, her mother slipped into a sharp fever one humid night. Before ten, load-shedding cut across the whole neighborhood. The ceiling fan slowed to a stop, leaving thick heat hanging over two sick beds inside one small flat.',
      'Her phone glowed at nine percent battery with almost nothing left in her bKash account and a polite, sharp reminder from the landlord waiting on screen. She looked at her contact list—dozens of names that used to call her sweet, bright, and loved. Her thumb hovered for two seconds, then locked the screen dark.',
      'Nuir lit one white candle on a saucer beside the fan switch. She checked both her parents’ foreheads, soaked a fresh cotton towel, and stepped onto the narrow black balcony overlooking the silent city. Something old broke loose cleanly inside her chest that night—not her spirit, only her habit of waiting on anyone else.',
    ],
    artworkKey: 'candle',
  },
  {
    id: 'valkyre-noir',
    number: '07',
    title: 'Valkyre Noir',
    theme: 'After',
    readTime: '3 min',
    whisper: 'The whole city went quiet the day she stopped asking for space and took it.',
    epigraph: 'They remembered the sweet girl they left behind. They were not ready for the woman who walked back in.',
    paragraphs: [
      'Once the flat went quiet past midnight, Nuir worked under a single yellow lamp like someone who refused to lose twice. She turned tired hours into real skill, late tuitions into high-paying remote clients, small cautious wins into a name people began recommending across offices from Gulshan to overseas. She never complained once. She never begged anyone who left her hanging to come back.',
      'Three years later, she bought a bright, wide home with a big wooden bookshelf and marble floors that belonged to her own deed. Her father sat peacefully by the wide window with fresh tea and two new paperbacks. Her mother walked through clean sunlit rooms without checking a single price tag. Before work, Nuir still stopped at Kamal bhai’s stall and left two cups paid for the blue-hood rickshaw puller—because she never forgot who actually stood in the rain.',
      'When she walked into the family gathering that Eid—no longer thin, no longer apologizing, dressed simply in a sharp dark shawl with calm eyes that had already survived every dark room they feared—the loud hallway went still. Every auntie stood up smiling a little too eagerly. Every cousin suddenly knew her number again. Up on her own wide rooftop at sunrise, wind lifting her shawl over waking Dhaka, Nuir didn’t waste a second looking down at them.',
      'People think a Valkyre wears armor and carries a sword above some faraway battlefield. The real ones wear dark shawls in the rain, carry a whole house alone when everyone else disappears, keep their heart intact, and walk out of the dark on their own two feet. She never needed anyone to save her. Her name is Nuir—and she rose taller than every roof around her anyway.',
    ],
    artworkKey: 'rooftop',
  },
];

export const STORY_THEMES: StoryTheme[] = ['Before', 'The Fall', 'The Street', 'After'];

export function formatStoryForCopy(story: StoryEntry): string {
  return `Chapter ${story.number}: ${story.title}\n\n"${story.epigraph}"\n\n${story.paragraphs.join('\n\n')}`;
}
