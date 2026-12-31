import { img } from './assets';

export const SITE = {
  name: 'Sportsman Inn',
  phone: '(252) 793-3095',
  tel: 'tel:+12527933095',
  /** Taken from the current contact page. Confirm with the owner. */
  email: 'info@innbga.com',
  street: '990 US-64',
  city: 'Plymouth, NC 27962',
  checkIn: '3:00 PM',
  checkOut: '11:00 AM',
  booking: 'https://bookingengine.stayflexi.com/?phid=64w46srw',
  directions: 'https://www.google.com/maps/search/?api=1&query=35.8478,-76.7567',
  map: 'https://www.google.com/maps?q=35.8478,-76.7567&z=15&output=embed',
  logo: img('sm-logo-1778783090-0'),
  /** Paste a form service URL (Formspree, your own API...). Empty = open the visitor's mail app. */
  formEndpoint: '',
  policies: [
    {
      label: 'Privacy Policy',
      url: 'https://sportsmaninnplymouth.com/policies.php?p=privacy_policy',
    },
    { label: 'SMS Terms', url: 'https://sportsmaninnplymouth.com/policies.php?p=sms_terms' },
    {
      label: 'Accessibility Policy',
      url: 'https://sportsmaninnplymouth.com/policies.php?p=accessibility_policy',
    },
  ],
};

export const NAV = [
  { label: 'Home', path: '/' },
  { label: 'Rooms', path: '/rooms' },
  { label: 'Amenities', path: '/amenities' },
  { label: 'Dining', path: '/dining' },
  { label: 'Attractions', path: '/attractions' },
  { label: 'Events', path: '/events' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];
