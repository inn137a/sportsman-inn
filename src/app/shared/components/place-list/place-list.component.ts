
import {
  Component,
  HostListener,
  computed,
  input,
  signal,
} from '@angular/core';

import { SITE } from '../../../core/data/site.data';
import { Place } from '../../../core/models/place.model';
import { Icon } from '../icon/icon.component';
import { PageHero } from '../page-hero/page-hero.component';
import { Reveal } from '../../directives/reveal.directive';

const directions = (p: Place) =>
  'https://www.google.com/maps/dir/?api=1&origin=' +
  encodeURIComponent(`${SITE.street}, ${SITE.city}`) +
  '&destination=' +
  encodeURIComponent(`${p.name}, ${p.address ?? 'Plymouth, NC'}`);

@Component({
  selector: 'app-place-list',
  imports: [PageHero, Reveal, Icon],
  templateUrl: './place-list.component.html',
  styleUrl: './place-list.component.scss',
})
export class PlaceList {
  readonly places = input.required<Place[]>();
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly text = input('');
  readonly image = input.required<string>();

  readonly cat = signal('All');
  readonly preview = signal<Place | null>(null);
readonly variant = input<'default' | 'attractions'>('default');
  readonly link = directions;

  readonly cats = computed(() => [
    'All',
    ...new Set(this.places().map((p) => p.cat)),
  ]);

  readonly shown = computed(() =>
    this.places().filter(
      (p) => this.cat() === 'All' || this.cat() === p.cat,
    ),
  );

  openPreview(place: Place) {
    this.preview.set(place);
    document.body.style.overflow = 'hidden';
  }

  closePreview() {
    this.preview.set(null);
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent) {
    if (event.key === 'Escape' && this.preview()) {
      this.closePreview();
    }
  }
}
