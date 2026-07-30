import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {SignalComponent} from '../signal/signal.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SignalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('FrontendSemana4');
}
