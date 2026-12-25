export type StoryAct =
  | 'Act I — The Girl Everyone Loved'
  | 'Act II — The Girl Nobody Saw'
  | 'Act III — The Woman Who Rose';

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
  act: StoryAct;
  focus: string;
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
    act: 'Act I — The Girl Everyone Loved',
    focus: 'Innocence and dreams',
    readTime: '4 min',
    whisper: 'A stub of yellow chalk, Baba laughing beside her, and a Friday afternoon that smelled like warm paratha.',
    epigraph: 'She thought twenty-five was far away, like another district across the bridge.',
    paragraphs: [
      'Every Friday before Maghrib, Nuir took a stub of yellow chalk from her geometry box and crouched along their second-floor balcony railing. Twenty-two: graduate first in her department. Twenty-four: take Baba somewhere quieter than Mirpur, maybe a house with trees outside the window. Twenty-five: a flat with a big bookshelf where nobody ever fought over space.',
      'Her father stood behind her with his steel saucer of sweet milk tea, nudging her shoulder with his slippered foot. "What about twenty-three?" he teased. "Did you skip an entire year because you’re impatient, or because you forgot how to count?"',
      '"Twenty-three is for working," Nuir said, squinting at her crooked yellow handwriting while the azan drifted across neighboring rooftops and mixed with rickshaw bells below. "Just make sure you sit in the front row at convocation. If you sit in the back, I’m not waving."',
      'He laughed hard enough to spill tea onto his wrist. "Front row, pressed punjabi, best camera I can borrow. Now wash your hands before your mother accuses both of us of letting the dal burn."',
      'She was easy to be around back then. Maliha stopped by twice a week with two cups of fuchka sauce leaking through paper packets, talking loudly about sitting side by side at university. Aunt Shahana sent warm pitha upstairs with cousin Rafi whenever winter arrived. Neighbors argued about water bills through the thin brick walls, yet the minute Nuir ran down the steps with her satchel bouncing, even the grumpy watchman smoothed his mustache and held the gate.',
      'From the kitchen floated the smell of toasted paratha oil and cumin. The yellow chalk rubbed off on Nuir’s knuckles, bright as marigold dust. She wiped it onto her kurta and never imagined how fast a wall forgets what you wrote on it.',
    ],
    artworkKey: 'balcony',
  },
  {
    id: 'empty-hook',
    number: '02',
    title: 'The Empty Hook by the Door',
    act: 'Act I — The Girl Everyone Loved',
    focus: 'Shock and disbelief',
    readTime: '4 min',
    whisper: 'Baba lifted his own motorcycle key off the brass hook before the buyer arrived.',
    epigraph: 'Some mornings arrive quietly and rearrange every chair inside a house.',
    paragraphs: [
      'The first monsoon storm after her father collapsed near the gate washed half the yellow chalk straight down the balcony drain. What remained looked pale and smudged—twenty-two missing its tail, twenty-five softened into a smear of gray plaster.',
      'During the first week, the narrow flat stayed crowded enough to feel warm. Neighbors carried bruised oranges in plastic bags. Maliha squeezed onto the edge of the bed holding Nuir’s hand tightly and swore she would bring class notes every Thursday. Rafi leaned against the doorway wearing clean sunglasses and told Nuir twice, loud enough for Aunt Shahana to hear, "Just tell me the amount, okay? Don’t hesitate—I’ll arrange it."',
      'Three weeks later, the crowd had shrunk to dust and clinic slips. One humid afternoon, Nuir walked into the hallway and froze. Her father—still thin beneath his cotton lungi, leaning weakly against the wall—was lifting the old key of his Hero Honda off the brass hook beside the calendar.',
      '"What are you doing?" Nuir asked, louder than she meant to.',
      'He did not turn around right away. His fingers closed slowly over the cold metal, wiping off grease that wasn’t even there anymore. "The man from the garage is coming at five," he said softly. "And there’s no point keeping it hanging there staring at us."',
      'That night, after the bike sputtered out of the lane for the last time, Nuir saw the red velvet bangle box open and flat inside her mother’s cupboard. She sat on the mosaic floor unable to swallow, hearing Baba clear his throat in the next room.',
      '"I used to worry about getting you home safely before dark," he whispered when she came in with his tablets. "Now I worry about how much of your life you’re spending getting me through another morning."',
      'Nuir texted Rafi the exact balance due on Friday’s pharmacy bill. Two blue ticks appeared almost instantly. No reply ever came. By the end of the month, Maliha’s Thursday visits shortened into polite voice notes sent from busy campus corridors.',
    ],
    artworkKey: 'emptyHook',
  },
  {
    id: 'five-hundred-mornings',
    number: '03',
    title: 'One Marigold in the Corner Bag',
    act: 'Act II — The Girl Nobody Saw',
    focus: 'Exhaustion and loneliness',
    readTime: '4 min',
    whisper: 'She snapped at Baba once over spilled tea—and hated the sound of her own voice for a week.',
    epigraph: 'She stopped reading the chalk stub rolling inside her corner bag beside the prescriptions.',
    paragraphs: [
      'Farmgate traffic did not care whose lungs were tired. Every morning for a year and a half, Nuir stood trapped inside a green CNG smelling of wet exhaust and rusted floor mats while the rain hammered straight down across Mirpur Road. Her father sat beside her gripping the brown report file between his knees like a schoolboy guarding a precious exam paper.',
      'Inside her cracked shoulder bag sat the tiny yellow chalk stub from the balcony, wedged underneath spare coin pouches and folded prescriptions. She never took it out anymore. There was nowhere left to write.',
      'One brutal Tuesday after waiting three hours on sticky green plastic chairs only to hear the doctor’s assistant reschedule the blood test, Nuir’s patience finally tore straight through. When her father accidentally bumped her elbow trying to steady himself and hot tea splashed over her fingers, she hissed before she could stop herself: "Can’t you just hold still for one second?"',
      'The silence that dropped over the corridor hurt worse than the scald on her skin. Her father pulled both hands slowly back into his lap like a scolded child, staring at his wet sandals without saying a single word.',
      'Nuir locked herself inside the damp clinic washroom for four minutes, biting the edge of her shawl so nobody would hear her shaking. She hated how ugly tiredness had made her. When she walked back out, she bought two cold water bottles from the gate, knelt beside his chair to wipe the mud off his sandal strap, and kept her voice gentle all the way home.',
      'Not everyone disappeared into excuses. At the lane corner, Kamal bhai slid half a cup of ginger tea across the wet wooden bench whenever her eyes looked hollow, waving off her crumpled ten-taka note without turning it into charity. And the old rickshaw puller with the patched blue hood quietly stopped asking for double fare when knee-deep monsoon water flooded the street. Nuir began tucking a five-taka marigold inside her bag on Fridays—not to look brave, only so Baba had something orange to look at besides gray concrete.',
    ],
    artworkKey: 'rainStreet',
  },
  {
    id: 'the-wedding',
    number: '04',
    title: 'A Paper Cup at Someone Else’s Wedding',
    act: 'Act II — The Girl Nobody Saw',
    focus: 'Humiliation and resentment',
    readTime: '4 min',
    whisper: 'Watching Maliha laugh beside Rafi under warm fairy lights broke something sharper than anger.',
    epigraph: 'She smiled so politely her cheeks hurt long after she reached the dark alley.',
    paragraphs: [
      'Nuir almost sent a message excusing herself from cousin Sharmin’s wedding, yet she knew Aunt Shahana would spend all week telling relatives her niece had grown proud or bitter. So she washed her only ironed salwar kameez by hand inside a chipped plastic bucket, dried it directly beneath the kitchen fan, and stood under the glowing fairy lights of the community center holding a plain paper cup of borhani.',
      'Maliha spotted her near the appetizer table wearing a glittering peach saree. "Oh! You actually came!" she laughed, hugging Nuir quickly while glancing over her shoulder at two university friends. "Look, we have to grab coffee next week, seriously—I saw your mom’s photo on Facebook, tell her I’m praying!" Before Nuir could answer, she was already pulling out her phone for a group selfie.',
      'Standing beside the cold polao plates, Aunt Shahana patted Nuir’s thin wrist loudly enough for three women nearby to hear. "Poor thing. Still hasn’t finished her final year. I keep telling her father to stop dragging this girl through every street—just find a steady boy who can handle the expenses."',
      'Right across the table, Rafi chuckled casually around a piece of roast chicken. "Yeah, tough time for jobs anyway. Good thing I didn’t lend out cash carelessly—my new bike installment starts Monday."',
      'Heat burned straight up Nuir’s neck. For one ugly, vivid second she pictured tipping the cold borhani right across the white tablecloth, screaming at all of them until the wedding drums stopped. She felt a shameful flash of venom even toward Maliha—not for having a peach saree, only for how light her shoulders looked.',
      'Instead she drank the sour yogurt down in two quiet swallows, dropped the crumpled paper cup in the bin, and left before the bride arrived. Walking home through wet neon alleys that smelled of frying oil and wet asphalt, she cried angrily for the first time in months—not because she was sad, only because she hated how powerless she felt standing beneath their lights.',
    ],
    artworkKey: 'wedding',
  },
  {
    id: 'nine-oclock-tuition',
    number: '05',
    title: 'The Marble Floor on Road Twelve',
    act: 'Act II — The Girl Nobody Saw',
    focus: 'Frustration and determination',
    readTime: '4 min',
    whisper: 'Her first remote client rejected her draft with one sentence—right after a bus soaked her coat.',
    epigraph: 'She stared at the glowing bookstore window and swore she would walk back through its door.',
    paragraphs: [
      'To buy herself a chance beyond morning checkups and kitchen math, Nuir started squeezing two worlds into every exhausting evening. At six she rode three crowded buses across Dhanmondi to tutor a careless rich teenager on cold marble floors where nobody offered her tea and his mother made her wait awkwardly beside the shoe rack whenever salary day slipped her mind.',
      'At ten she climbed off the return bus soaking wet beside the glowing glass window of a small corner bookstore she used to browse with Maliha. She kept her chin down, picked up two warm loaves of bread for breakfast, and walked home without looking back.',
      'Past midnight, once her father snored lightly under the humming ceiling fan, Nuir propped a borrowed laptop on her knees and taught herself interface layout and basic data spreadsheets from free videos until her eyes blurred. After six weeks of stumbling practice, she finally landed a small freelance task from an overseas agency.',
      'She worked through two sleepless nights to finish it. At 3:12 a.m., the reply popped open: "This feels amateur. Please refund or redo from scratch."',
      'Nuir slapped the laptop shut so hard the hinges cracked faintly. She stood in the dark room breathing fast, suddenly flooded with resentment—at her father’s sickness, at the friends posting trip photos from Sylhet, at the marble-floor mother who hadn’t paid Tuesday’s tuition yet. For ten dizzy minutes she actually looked at the wooden door and imagined grabbing her bag and simply leaving on the dawn bus to nowhere.',
      'Then her mother coughed faintly through the thin wall. Nuir stood frozen until her shoulders settled, opened the lid again, zoomed in on the client’s blunt notes, and stayed awake till dawn rebuilding every single line cleanly. Three days later, the agency paid thirty-eight dollars—not enough to save anyone, yet the first money she had ever earned outside a cramped room.',
    ],
    artworkKey: 'bookstore',
  },
  {
    id: 'load-shedding',
    number: '06',
    title: 'Candle on a Saucer',
    act: 'Act II — The Girl Nobody Saw',
    focus: 'Emotional exhaustion',
    readTime: '4 min',
    whisper: 'A bad client scam ate two weeks of groceries, her mother fell sick, and the power cut at nine.',
    epigraph: 'She found the crumbly yellow chalk behind a terracotta pot while clearing the dark balcony.',
    paragraphs: [
      'A month after that first small win, Nuir made a mistake that stung worse than any insult. Hungry to clear overdue pharmacy bills faster, she took a bigger remote contract without asking for an upfront deposit—and watched the client lock the account and vanish after she delivered twelve nights of finished work.',
      'Two days later, her mother couldn’t sit up out of bed. Fever burned hot beneath her collar. By nine o’clock, load-shedding swallowed the whole neighborhood in thick humid black. The ceiling fan ticked slower, slower, then hung dead over two quiet beds while neighbors argued loudly through the shaft wall about the missing generator.',
      'Nuir’s phone battery glowed red at nine percent. Her bKash account held less than two hundred taka. On screen sat a polite, stiff note from the landlord about Friday morning.',
      'She lit one white candle inside a steel saucer, soaked a cotton towel in cool water for her mother’s forehead, and walked out to the dark balcony just to catch half a breath of humid air. Bending to pull a dry pot away from the drain, her fingers brushed something dry and dusty in the concrete corner.',
      'It was the old yellow chalk stub, worn down shorter than her thumbnail.',
      'Nuir sat right down on the damp cement tile with her knees pulled tight to her chest, rolling the chalk slowly between her thumb and finger. For half an hour she didn’t force herself to be brave or plan tomorrow. She just let the grief, the anger at Rafi, the shame of trusting a scammer, and the terrible guilt of wishing she had somebody else’s ordinary life spill quietly down her face in the dark until nothing sharp was left inside her throat.',
      'When the power blinked back on near midnight and the ceiling fan shuddered back to life, she stood up, tucked the tiny chalk safely into her tin box, and wrote one new rule on the first clean page of her notebook: half upfront, never free, never again.',
    ],
    artworkKey: 'candle',
  },
  {
    id: 'valkyre-noir',
    number: '07',
    title: 'Valkyre Noir',
    act: 'Act III — The Woman Who Rose',
    focus: 'Peace, dignity, and independence',
    readTime: '5 min',
    whisper: 'No magic jump—just two years of hard lessons, one quiet room of books, and two cups of cha.',
    epigraph: 'She did not write about money or a bigger house. She simply wrote: Tomorrow.',
    paragraphs: [
      'The climb never looked glamorous from the inside. There was no overnight offer or dramatic movie twist. Nuir simply stopped chasing quick shortcuts, signed written contracts before opening a file, and turned every mistake from the lost contract into sharper instincts. She lost a few early pitches. She corrected flaws bluntly instead of taking them personally. Gradually, one satisfied small business owner introduced her to a second, then a steady design team in Singapore began sending monthly retainer work.',
      'Six months in, she finally quit the marble-floor tuition on Road Twelve. A year later, she walked back into the glowing corner bookstore beside the bus stop and bought two paperbacks without glancing at the back price—one for herself, and a detective novel for Baba.',
      'By the third winter, she signed the lease on a bright ground-floor flat with wide south windows, cool mosaic floors, and no steep stairs for her father’s knees. He still kept his tea saucer close to the window where sunlight pooled across his fingers every morning. Her mother laughed easily near the stove again, arguing playfully whenever Nuir left a wet towel on the dining chair.',
      'People talk differently once you stop needing anything. At a small Eid dinner that spring, Maliha hovered beside the doorway smiling stiffly—"We really lost touch, didn’t we? Let’s catch up soon!" Aunt Shahana pulled Nuir beside her proudly, boasting to a newcomer how she always knew this girl would handle everything. Rafi stepped over holding a glass of juice, suddenly eager to ask about remote work for his brother.',
      'Nuir answered each of them politely, with calm eyes and zero heat. She felt neither triumphant nor cruel—only strangely light, like someone who had finally set down a bag she carried two stops too far.',
      'The next morning before sunrise, she drove past her old neighborhood just to breathe the early air. Mist still clung softly around Dhaka’s tangled wires and water tanks. Kamal bhai was lighting his kerosene stove under the crooked blue tarp when Nuir stopped beside the wet wooden bench.',
      'He squinted once, then broke into a broad grin over the steaming aluminum kettle. "Apa, cha khaben?"',
      'Nuir reached into her pocket, smiled lightly, and laid a crisp note down beside the biscuits. "Duita den," she said softly. "Ekta apnar jonno."',
      'They drank quietly while the lane woke up around them—rickshaw bells, shutter doors rolling open, fresh paratha frying down the bend. Back home on her wide new balcony overlooking clear pale morning clouds, Nuir pulled the tiny stub of yellow chalk from her tin box and leaned once against the iron rail. This time, she wrote nothing about money, degrees, or a bigger house. She simply wrote: Tomorrow.',
    ],
    artworkKey: 'rooftop',
  },
];

export const STORY_ACTS: StoryAct[] = [
  'Act I — The Girl Everyone Loved',
  'Act II — The Girl Nobody Saw',
  'Act III — The Woman Who Rose',
];

export function formatStoryForCopy(story: StoryEntry): string {
  return `${story.act}\nChapter ${story.number}: ${story.title}\n\n"${story.epigraph}"\n\n${story.paragraphs.join('\n\n')}`;
}
