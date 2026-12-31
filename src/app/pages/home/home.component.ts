import { ATTRACTIONS } from '../../core/data/attractions.data';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/data/site.data';
import {
  HERO,
  PHOTO,
  HIGHLIGHTS,
  HOME_WHY,
  HOME_EXTRAS,
  HOME_PERKS,
  HOME_EXPLORE,
} from '../../core/data/home.data';
import { ROOMS } from '../../core/data/rooms.data';
import { RATINGS, REVIEWS } from '../../core/data/reviews.data';
import { Icon } from '../../shared/components/icon/icon.component';
import { RoomCard } from '../../shared/components/room-card/room-card.component';
import { Reveal } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon, Reveal, RoomCard],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class Home {
  readonly site = SITE;
  readonly slides = HERO;
  readonly photo = PHOTO;
  readonly rooms = ROOMS;
  readonly highlights = HIGHLIGHTS;
  readonly ratings = RATINGS;
  readonly reviews = REVIEWS;
  readonly nearby = [...ATTRACTIONS].sort((a, b) => a.miles - b.miles).slice(0, 4);
  readonly slide = signal(0);
  readonly review = signal(0);
  readonly current = computed(() => this.reviews[this.review()]);

  readonly why = HOME_WHY;
  readonly extras = HOME_EXTRAS;
  readonly perks = HOME_PERKS;
  readonly explore = HOME_EXPLORE;

  constructor() {
    const still = () =>
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('a11y-still');
    const hero = setInterval(() => {
      if (!still()) this.slide.update((i) => (i + 1) % this.slides.length);
    }, 5500);
    const rev = setInterval(() => {
      if (!still()) this.nextReview();
    }, 7000);
    inject(DestroyRef).onDestroy(() => {
      clearInterval(hero);
      clearInterval(rev);
    });
  }
  nextReview() {
    this.review.update((i) => (i + 1) % this.reviews.length);
  }
}
