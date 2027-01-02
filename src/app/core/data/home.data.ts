import { ATTRACTIONS } from './attractions.data';
import { img } from './assets';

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
  { icon: 'clock', label: '24-Hour Front Desk' },
  { icon: 'wifi', label: 'Free Wi-Fi' },
  { icon: 'car', label: 'Free Parking' },
  { icon: 'snowflake', label: 'Air Conditioning' },
  { icon: 'paw', label: 'Pet Friendly' },
];

export const HOME_WHY = [
  'Free Wi-Fi',
  'Air-conditioned rooms',
  'Free parking',
  'Pet-friendly accommodation',
  '24-hour front desk',
  'Convenient Plymouth location',
];

export const HOME_EXTRAS = [
  {
    icon: 'bed',
    title: 'Comfortable Rooms',
    text: 'Relax in a comfortable room during your stay.',
  },
  {
    icon: 'shirt',
    title: 'Guest Laundry',
    text: 'Self-service laundry facilities for added convenience.',
  },
  {
    icon: 'shopping-bag',
    title: 'Vending Machines',
    text: 'Convenient access to snacks and refreshments.',
  },
  {
  icon: 'clock',
  title: '24-Hour Front Desk',
  text: 'Our front desk is available around the clock to assist guests.'
}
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
