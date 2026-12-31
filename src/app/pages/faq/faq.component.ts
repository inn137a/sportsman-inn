import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/data/site.data';
import { PHOTO } from '../../core/data/home.data';
import { FAQS } from '../../core/data/faq.data';
import { PageHero } from '../../shared/components/page-hero/page-hero.component';

@Component({
  selector: 'app-faq',
  imports: [PageHero, RouterLink],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss',
})
export class Faq {
  readonly image = PHOTO.exterior;
  readonly faqs = FAQS;
  readonly site = SITE;
}
