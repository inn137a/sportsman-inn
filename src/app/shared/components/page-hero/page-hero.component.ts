import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-hero',
  templateUrl: './page-hero.component.html',
  styleUrl: './page-hero.component.scss',
})
export class PageHero {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly text = input('');
  readonly image = input.required<string>();
}
