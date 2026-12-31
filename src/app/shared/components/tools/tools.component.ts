import { Component, signal } from '@angular/core';
import { Icon } from '../icon/icon.component';

/** Floating back-to-top button. */
@Component({
  selector: 'app-tools',
  imports: [Icon],
  host: { '(window:scroll)': 'onScroll()' },
  templateUrl: './tools.component.html',
  styleUrl: './tools.component.scss',
})
export class Tools {
  readonly showTop = signal(false);

  onScroll() {
    this.showTop.set(window.scrollY > 600);
  }

  top() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
