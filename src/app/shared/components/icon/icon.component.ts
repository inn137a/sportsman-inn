import { Component, input } from '@angular/core';

const PATHS: Record<string, string> = {
  coffee:
    'M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.5a2.5 2.5 0 0 1 0 5H17M7 2v3M11 2v3M3 22h16',
  wifi: 'M2 9a15 15 0 0 1 20 0M5.5 13a10 10 0 0 1 13 0M9 16.5a5 5 0 0 1 6 0M12 20h.01',
  car: 'M5 17h14M4 17v-5l2-6h12l2 6v5M4 12h16M7 17v3M17 17v3M7.5 14.5h.01M16.5 14.5h.01',
  boat: 'M3 14h18l-3 5H7zM12 3v11M12 4l6 8h-6M2 22c2-2 4-2 5 0 2-2 4-2 5 0 2-2 4-2 5 0 1-2 3-2 5 0',
  paw: 'M12 12c-3 0-6 4-6 6s2 3 6 1c4 2 6 1 6-1s-3-6-6-6zM5 10h.01M9 6h.01M15 6h.01M19 10h.01',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  phone:
    'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z',
  pin: 'M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  bed: 'M3 20V6M3 16h18v4M3 12h18v4M7 12V9h5v3M12 12V9h7a2 2 0 0 1 2 2v1',
  users:
    'M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M18 15a7 7 0 0 1 4 6',
  check: 'M4 12l5 5L20 6',
  arrow: 'M4 12h16M13 5l7 7-7 7',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  up: 'M5 15l7-7 7 7',
  close: 'M5 5l14 14M19 5L5 19',
  menu: 'M3 6h18M3 12h18M3 18h18',
  access: 'M12 2.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM4 9l8 1 8-1M12 10v5M12 15l-4 6M12 15l4 6',
};

@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
})
export class Icon {
  readonly name = input.required<string>();
  d() {
    return PATHS[this.name()] ?? '';
  }
}
