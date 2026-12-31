import { Room } from '../models/room.model';
import { img } from './assets';

export const ROOMS: Room[] = [
  {
    slug: 'premium-king',
    name: 'Premium King Room',
    tag: 'Couples & business',
    beds: 1,
    sleeps: 2,
    blurb:
      'Stretch out in a roomy king room with a work desk, a big flat-screen TV and teal accents.',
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
    name: 'Superior Double Queen',
    tag: 'Family favorite',
    beds: 2,
    sleeps: 4,
    blurb: 'Two queen beds and space to spread out, ideal for families and fishing buddies.',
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
    blurb: 'A flexible studio with room for up to three guests.',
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
    tag: 'Great value',
    beds: 2,
    sleeps: 4,
    blurb: 'A comfortable, practical room with two full beds.',
    photos: ['double-mixed2-1778089736-0', 'bathroom9-1778089859-0', 'bathroom10-1778089747-0'].map(
      img,
    ),
  },
];

export const ROOM_FEATURES = [
  'Free Wi-Fi',
  '55" LED TV with premium channels',
  'Air conditioning & heating',
  'Fridge',
  'Microwave',
];
