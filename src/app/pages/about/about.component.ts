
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
      title: 'Classic Charm. Completely Reimagined.',
      image: PHOTO.exterior,
      alt: 'Sportsman Inn property exterior',
      text: 'The Sportsman Inn has been a part of the Plymouth community for years. Our 32-room motel has undergone a complete renovation, preserving the old-school charm of a classic motel while upgrading every room for today’s traveler.',
      detail: 'Enjoy high-speed Wi-Fi, flat-screen TVs, comfortable bedding and modern conveniences designed to make your stay relaxing.',
    },
    {
      number: '02',
      eyebrow: 'MADE FOR ADVENTURE',
      title: 'The Ultimate Angler’s Retreat.',
      image: PHOTO.boats,
      alt: 'Boats and outdoor activities near Plymouth',
      text: 'Plymouth is recognized for its outstanding fishing opportunities. Located just minutes from the Roanoke River and Albemarle Sound, Sportsman Inn is a convenient home base for anglers and outdoor enthusiasts.',
      detail: 'Explore nearby boat ramps, local bait shops and the waters known for striped bass and a diverse river ecosystem.',
    },
    {
      number: '03',
      eyebrow: 'LOCAL HISTORY & CULTURE',
      title: 'Explore Historic Plymouth.',
      image: PHOTO.patio,
      alt: 'Outdoor setting at Sportsman Inn',
      text: 'Beyond the water, Plymouth offers a fascinating connection to American history. The town was the site of the Battle of Plymouth during the Civil War and is home to interesting historical landmarks.',
      detail: 'Visit the Port O’ Plymouth Museum, discover the area’s maritime heritage or plan your trip around the annual North Carolina Black Bear Festival.',
    },
  ];
}
