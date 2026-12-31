import { Component, computed, signal } from '@angular/core';
import { PHOTO } from '../../core/data/home.data';
import { GALLERY } from '../../core/data/gallery.data';
import { Icon } from '../../shared/components/icon/icon.component';
import { PageHero } from '../../shared/components/page-hero/page-hero.component';
import { Reveal } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-gallery',
  imports: [PageHero, Reveal, Icon],
  host: { '(document:keydown)': 'key($event)' },
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class Gallery {
  readonly image = PHOTO.lighthouse;
  readonly cats = ['All', 'Property', 'Rooms'];
  readonly cat = signal('All');
  readonly open = signal<number | null>(null);
  readonly shown = computed(() =>
    GALLERY.filter((g) => this.cat() === 'All' || g.cat === this.cat()),
  );
  move(step: number, e?: Event) {
    e?.stopPropagation();
    const n = this.shown().length;
    this.open.update((i) => (i === null ? i : (i + step + n) % n));
  }
  key(e: KeyboardEvent) {
    if (this.open() === null) return;
    if (e.key === 'Escape') this.open.set(null);
    if (e.key === 'ArrowLeft') this.move(-1);
    if (e.key === 'ArrowRight') this.move(1);
  }
}
