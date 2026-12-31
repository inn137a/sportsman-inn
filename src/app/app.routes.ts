import { Routes } from '@angular/router';

const t = (s: string) => `${s} | Sportsman Inn, Plymouth NC`;

export const routes: Routes = [
  {
    path: '',
    title: 'Sportsman Inn | Affordable Hotel in Plymouth, NC',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.Home),
  },
  {
    path: 'rooms',
    title: t('Rooms'),
    loadComponent: () => import('./pages/rooms/rooms.component').then((m) => m.Rooms),
  },
  {
    path: 'rooms/:slug',
    title: t('Room details'),
    loadComponent: () =>
      import('./pages/room-detail/room-detail.component').then((m) => m.RoomDetail),
  },
  {
    path: 'amenities',
    title: t('Amenities'),
    loadComponent: () => import('./pages/amenities/amenities.component').then((m) => m.Amenities),
  },
  {
    path: 'dining',
    title: t('Dining'),
    loadComponent: () => import('./pages/dining/dining.component').then((m) => m.Dining),
  },
  {
    path: 'attractions',
    title: t('Attractions'),
    loadComponent: () =>
      import('./pages/attractions/attractions.component').then((m) => m.Attractions),
  },
  {
    path: 'events',
    title: t('Events'),
    loadComponent: () => import('./pages/events/events.component').then((m) => m.Events),
  },
  {
    path: 'reviews',
    title: t('Reviews'),
    loadComponent: () => import('./pages/reviews/reviews.component').then((m) => m.Reviews),
  },
  {
    path: 'faq',
    title: t('FAQ'),
    loadComponent: () => import('./pages/faq/faq.component').then((m) => m.Faq),
  },
  {
    path: 'gallery',
    title: t('Gallery'),
    loadComponent: () => import('./pages/gallery/gallery.component').then((m) => m.Gallery),
  },
  {
    path: 'about',
    title: t('About'),
    loadComponent: () => import('./pages/about/about.component').then((m) => m.About),
  },
  {
    path: 'contact',
    title: t('Contact'),
    loadComponent: () => import('./pages/contact/contact.component').then((m) => m.Contact),
  },
  { path: '**', redirectTo: '' },
];
