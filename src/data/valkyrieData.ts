import portraitImg from '../assets/images/dhaka_nuir_portrait_1798240683585.jpg';
import balconyImg from '../assets/images/ch1_balcony_chalk_1798241688591.jpg';
import emptyHookImg from '../assets/images/ch2_empty_hook_1798241689517.jpg';
import rainStreetImg from '../assets/images/dhaka_rain_street_1798240685960.jpg';
import weddingImg from '../assets/images/ch4_wedding_lights_1798241689632.jpg';
import bookstoreImg from '../assets/images/ch5_rainy_bookstore_1798241690855.jpg';
import candleImg from '../assets/images/ch6_candle_blackout_1798241690812.jpg';
import rooftopImg from '../assets/images/dhaka_rooftop_dawn_1798240685732.jpg';

export const ASSETS = {
  portrait: portraitImg,
  balcony: balconyImg,
  emptyHook: emptyHookImg,
  rainStreet: rainStreetImg,
  wedding: weddingImg,
  bookstore: bookstoreImg,
  candle: candleImg,
  rooftop: rooftopImg,
} as const;

export interface DossierEntry {
  label: string;
  value: string;
}

export const DOSSIER_ENTRIES: DossierEntry[] = [
  { label: 'Title', value: 'Valkyre Niur' },
  { label: 'Character', value: 'Niur' },
  { label: 'Setting', value: 'Dhaka, Bangladesh' },
  { label: 'Length', value: 'Seven Short Chapters' },
];

export const INTRODUCTION_PARAGRAPHS: string[] = [
  'Three acts. Seven chapters. A bright Friday afternoon with yellow chalk along a balcony railing—before a single phone call empties out a crowded flat in Mirpur.',
  'Inside these pages are the people who stayed in photographs rather than doorways, the mornings stuck behind Farmgate traffic with a brown report file, the mistakes that hurt, and the tired girl who snapped once in a clinic corridor and hated herself for it.',
  'Not a superhero. Just Niur—breaking quietly, rebuilding slowly under a yellow desk lamp, and remembering who handed her ginger tea in the rain.',
];
