
import { Room } from '../models/room.model';
import { img } from './assets';

export const ROOMS: Room[] = [
  {
    slug: 'premium-king',
    name: 'Premium King Room',
    tag: 'Spacious comfort',
    beds: 1,
    sleeps: 2,
    blurb: 'Relax in spacious comfort!',
    photos: [
      'king-angle-3-1797351450-0',
      'king-angle-4-1797351450-0',
      'king-angle-2-1797351449-0',
      'king-angle-1-1797351448-0',
      'bathroom10-1778089747-0',
      'vanity5-1778089827-0',
    ].map(img),
  },
  {
    slug: 'superior-double-queen',
    name: 'Superior Double Queen Room',
    tag: 'Family comfort',
    beds: 2,
    sleeps: 4,
    blurb: 'Families can rest in utter comfort!',
    photos: [
      'double-queen14-1778089818-0',
      'double-queen12-1778089765-0',
      'double-queen-1778089837-0',
      'double-queen17-1778089889-0',
      'bathroom10-1778089747-0',
      'bathrrom10-1778089880-0',
    ].map(img),
  },
  {
    slug: 'deluxe-queen-studio',
    name: 'Deluxe Queen Studio',
    tag: 'Flexible stay',
    beds: 1,
    sleeps: 3,
    blurb: 'Flexibility for up to three!',
    photos: [
      'double-queen13-1778089786-0',
      'double-queen9-1778089807-0',
      'bathroom9-1778089859-0',
      'bathroom1-1778089758-0',
    ].map(img),
  },
  {
    slug: 'standard-double-full',
    name: 'Standard Double Full',
    tag: 'Comfortable stay',
    beds: 2,
    sleeps: 4,
    blurb: 'Comfortable and practical!',
    photos: [
      'double-mixed2-1778089736-0',
      'bathroom9-1778089859-0',
      'bathroom10-1778089747-0',
    ].map(img),
  },
];

export const ROOM_FEATURES = [
  'Free Wi-Fi',
  'Mini-fridge',
  'Microwave',
];
