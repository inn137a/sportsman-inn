import { Component } from '@angular/core';
import { PHOTO } from '../../core/data/home.data';
import { RATINGS, REVIEWS } from '../../core/data/reviews.data';
import { PageHero } from '../../shared/components/page-hero/page-hero.component';
import { Reveal } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-reviews',
  imports: [PageHero, Reveal],
  templateUrl: './reviews.component.html',
  styleUrl: './reviews.component.scss',
})
export class Reviews {
  readonly image = PHOTO.lighthouse;
  readonly ratings = RATINGS;
  readonly reviews = REVIEWS;
}
