
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PHOTO } from '../../core/data/home.data';
import { PageHero } from '../../shared/components/page-hero/page-hero.component';
import { Reveal } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [PageHero, Reveal, RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class About {
  readonly photo = PHOTO;
readonly image = '/assets/images/gallery-03-1779231827-0.webp';
  readonly bookingUrl =
    'https://pms.inngeniusai.com/widget/index.html?key=hbk_0d014a31e6b424bdfc3d6d7fdd780231';

  readonly sections = [
  {
    number: '01',
    eyebrow: 'A LEGACY REBORN',
    title: 'Classic Charm. Modern Comfort.',
    image: PHOTO.exterior,
    alt: 'Sportsman Inn property exterior',
    text: 'The Sportsman Inn has been part of the Plymouth community for years. Our 32-room motel has undergone a complete renovation, bringing updated comforts to a classic motel setting.',
    detail: 'Guests can enjoy free Wi-Fi, free parking, a mini-fridge and microwave in every room.',
  },
  {
    number: '02',
    eyebrow: 'MADE FOR ADVENTURE',
    title: 'A Convenient Stay for Outdoor Enthusiasts.',
    image: PHOTO.boats,
    alt: 'Boats and outdoor activities near Plymouth',
    text: 'Plymouth offers opportunities to enjoy fishing and outdoor recreation along the Roanoke River and surrounding waterways.',
    detail: 'Explore nearby fishing access, boat ramps and the natural beauty of the Roanoke River and Albemarle Sound.',
  },
  {
    number: '03',
    eyebrow: 'LOCAL HISTORY & CULTURE',
    title: 'Discover Historic Plymouth.',
    image: PHOTO.patio,
    alt: 'Outdoor setting at Sportsman Inn',
    text: 'Plymouth has a rich history, including its important role in the Civil War and the 1864 Battle of Plymouth.',
    detail: 'Visit the Port O’ Plymouth Museum, explore the town’s maritime heritage and discover local events such as the North Carolina Black Bear Festival.',
  },
];
}