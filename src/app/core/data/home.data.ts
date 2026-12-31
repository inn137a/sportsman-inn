import { ATTRACTIONS } from './attractions.data';
import { img } from './assets';
import { SITE } from './site.data';

export const HERO = [
  {
    src: img('gallery-04-1779231837-0'),
    alt: 'Lighthouse and motel rooms with blue doors',
  },
  {
    src: img('gallery-03-1779231827-0'),
    alt: 'Newly renovated motel exterior',
  },
  {
    src: img('gallery-11-1779234071-0'),
    alt: 'Sportsman Inn sign, lawn and pine trees',
  },
];
export const PHOTO = {
  lighthouse: img('gallery-01-1779231806-0'),
  boats: img('gallery-08-1779231880-0'),
  picnic: img('gallery-10-1779231901-0'),
  cornhole: img('gallery-12-1779231922-0'),
  parking: img('sportsman-truck-and-boat-parking-1780145087-0'),
  exterior: img('7f646fcff8ea569f-1780145086-0'),
  patio: img('gallery-06-1779231859-0'),
  king: img('king-angle-3-1797351450-0'),
  queen: img('double-queen14-1778089818-0'),
  bath: img('bathroom10-1778089747-0'),
   dining: 'assets/images/gallery-10-1779231901-0.webp',
};

export const HIGHLIGHTS = [
  { icon: 'coffee', label: 'Free Breakfast' },
  { icon: 'wifi', label: 'Free Wi-Fi' },
  { icon: 'car', label: 'Free Parking' },
  { icon: 'boat', label: 'Boat Charging' },
  { icon: 'paw', label: 'Dog Friendly' },
  { icon: 'clock', label: '24h Front Desk' },
];

export const HOME_WHY = [
  'Free continental breakfast',
  'Free high-speed Wi-Fi',
  'Free parking for cars, trucks and boats',
  'Boat charging outlets',
  'Dog friendly with play area',
  'Minutes from the Roanoke River',
];

export const HOME_EXTRAS = [
  { icon: 'boat', title: 'Angler ready', text: 'Park your boat and charge it overnight.' },
  {
    icon: 'users',
    title: 'Outdoor hangout',
    text: 'Gazebo, picnic tables, BBQ grill and cornhole.',
  },
  { icon: 'clock', title: 'Guest laundry', text: 'Handy for crews, families and longer stays.' },
  { icon: 'coffee', title: 'Coffee & snacks', text: 'Coffee bar, vending machines and ice.' },
];

export const HOME_PERKS = [
  { icon: 'check', title: 'Book direct', text: 'No OTA markups on our rates' },
  { icon: 'clock', title: 'Easy check-in', text: `From ${SITE.checkIn}, desk staffed 24/7` },
  { icon: 'paw', title: 'Bring your dog', text: 'Up to 35 lbs, fee applies' },
  { icon: 'phone', title: 'Real people', text: SITE.phone },
];

export const HOME_EXPLORE = [
  {
    title: 'History & Heritage',
    src: ATTRACTIONS[3].src,
    link: '/attractions',
    items: ["Port o' Plymouth Museum", 'Roanoke River Maritime Museum', 'Somerset Place'],
  },
  {
    title: 'Nature & Water',
    src: ATTRACTIONS[7].src,
    link: '/attractions',
    items: ['Pettigrew State Park', 'Cashie Wetlands Walk', 'Moratoc Park'],
  },
  {
    title: 'Eat Local',
    src: PHOTO.picnic,
    link: '/dining',
    items: ["Hardison's Carolina BBQ", "Stella's Cafe", "Belcher's Grill"],
  },
];
