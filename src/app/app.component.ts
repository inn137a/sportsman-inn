import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/components/header/header.component';
import { Footer } from './shared/components/footer/footer.component';
import { Tools } from './shared/components/tools/tools.component';
import { Accessibility } from './shared/components/accessibility/accessibility.component';
import { Loader } from './shared/components/loader/loader.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Tools, Accessibility, Loader],
  templateUrl: './app.component.html',
})
export class App {}
