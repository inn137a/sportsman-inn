import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SITE, NAV } from '../../../core/data/site.data';
import { Icon } from '../icon/icon.component';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, Icon],
  host: { '(window:scroll)': 'onScroll()', '(document:keydown.escape)': 'open.set(false)' },
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class Header {
  readonly site = SITE;
  readonly nav = NAV;
  readonly open = signal(false);
  readonly stuck = signal(false);
  readonly progress = signal(0);

  onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    this.stuck.set(window.scrollY > 40);
  }
}
