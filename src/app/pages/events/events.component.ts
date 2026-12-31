
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

import { PHOTO } from '../../core/data/home.data';
import { EVENTS } from '../../core/data/events.data';
import { PageHero } from '../../shared/components/page-hero/page-hero.component';
import { Reveal } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-events',
  imports: [PageHero, Reveal, RouterLink, DatePipe],
  templateUrl: './events.component.html',
  styleUrl: './events.component.scss',
})
export class Events {
  // readonly image = PHOTO.patio;
 readonly image = '/assets/images/gallery-06-1779231859-0.webp';
  readonly encodeURIComponent = encodeURIComponent;

  private readonly today = new Date().toLocaleDateString('en-CA');

  readonly events = EVENTS
    .filter((e) => e.date >= this.today)
    .sort((a, b) => a.date.localeCompare(b.date));

  label(d: string) {
    return new Date(d + 'T00:00:00').toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }
}
