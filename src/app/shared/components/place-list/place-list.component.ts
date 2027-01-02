
import {
  Component,
  HostListener,
  OnDestroy,
  computed,
  input,
  signal,
} from '@angular/core';

import {
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';

import { SITE } from '../../../core/data/site.data';
import { Place } from '../../../core/models/place.model';
import { Icon } from '../icon/icon.component';
import { PageHero } from '../page-hero/page-hero.component';
import { Reveal } from '../../directives/reveal.directive';

const directions = (p: Place) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    `${SITE.street}, ${SITE.city}, NC`
  )}&destination=${encodeURIComponent(
    `${p.name}, ${p.address ?? 'Plymouth, NC'}`
  )}&travelmode=driving`;

@Component({
  selector: 'app-place-list',
  imports: [PageHero, Reveal, Icon],
  templateUrl: './place-list.component.html',
  styleUrl: './place-list.component.scss',
})
export class PlaceList implements OnDestroy {

private readonly injector = inject(Injector);

readonly lightbox = viewChild<ElementRef<HTMLElement>>('lightbox');

private previewTrigger: HTMLElement | null = null;

  readonly places = input.required<Place[]>();
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly text = input('');
  readonly image = input.required<string>();

  readonly cat = signal('All');
  readonly preview = signal<Place | null>(null);
  readonly variant = input<'default' | 'attractions'>('default');

  readonly link = directions;

  private previousOverflow = '';

  readonly cats = computed(() => [
    'All',
    ...new Set(this.places().map((p) => p.cat)),
  ]);

  readonly shown = computed(() =>
    this.places().filter(
      (p) => this.cat() === 'All' || this.cat() === p.cat,
    ),
  );

openPreview(place: Place, event: MouseEvent) {
  if (!this.preview()) {
    this.previousOverflow = document.body.style.overflow;
    this.previewTrigger = event.currentTarget as HTMLElement;
  }

  this.preview.set(place);
  document.body.style.overflow = 'hidden';

  afterNextRender(
    () => {
      this.lightbox()?.nativeElement.focus();
    },
    { injector: this.injector },
  );
}

closePreview() {
  if (!this.preview()) return;

  this.preview.set(null);
  document.body.style.overflow = this.previousOverflow;

  afterNextRender(
    () => {
      this.previewTrigger?.focus();
      this.previewTrigger = null;
    },
    { injector: this.injector },
  );

  
}
onLightboxKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    this.closePreview();
    return;
  }

  if (event.key !== 'Tab') return;

  const dialog = this.lightbox()?.nativeElement;
  if (!dialog) return;

  const focusable = Array.from(
    dialog.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);

  if (!focusable.length) {
    event.preventDefault();
    dialog.focus();
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;

  if (event.shiftKey && (active === first || active === dialog)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (active === last || active === dialog)) {
    event.preventDefault();
    first.focus();
  }
}

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent) {
    if (event.key === 'Escape' && this.preview()) {
      this.closePreview();
    }
  }

  ngOnDestroy() {
    document.body.style.overflow = this.previousOverflow;
  }
}

