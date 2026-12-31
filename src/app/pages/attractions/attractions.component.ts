import { Component } from '@angular/core';
import { ATTRACTIONS } from '../../core/data/attractions.data';
import { PlaceList } from '../../shared/components/place-list/place-list.component';

@Component({
  selector: 'app-attractions',
  imports: [PlaceList],
  templateUrl: './attractions.component.html',
})
export class Attractions {
  readonly places = ATTRACTIONS;
  readonly heroImage = ATTRACTIONS[7].src;
}