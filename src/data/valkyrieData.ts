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
  { label: 'Title', value: 'Valkyre Noir' },
  { label: 'Character', value: 'Nuir' },
  { label: 'Setting', value: 'Dhaka, Bangladesh' },
  { label: 'Length', value: 'Seven Short Chapters' },
];

export const INTRODUCTION_PARAGRAPHS: string[] = [
  'When life was warm, everyone adored Nuir—friends, neighbors, and relatives filled the room around her laugh. The week her father fell sick and nearly everything vanished, those same chairs slowly emptied out, leaving her to do everything alone.',
  'For a year and a half she carried the whole house through monsoon rain, morning checkups, quiet weddings, late tuitions, and dark load-shedding nights when her mother fell sick too.',
  'No one came back to lift the weight. She stopped waiting, built herself quietly in the dark, and rose tall enough that the whole room went still the day she walked back in.',
];
