import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE, NAV } from '../../../core/data/site.data';
import { Icon } from '../icon/icon.component';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class Footer {
  readonly site = SITE;
  readonly nav = NAV;
  readonly year = new Date().getFullYear();
}
