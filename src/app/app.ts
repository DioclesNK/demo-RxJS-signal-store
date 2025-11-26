import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MenuComponent} from './ui/components/global/menu-component/menu-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('TeamDevSignalStoreDemo');
}
