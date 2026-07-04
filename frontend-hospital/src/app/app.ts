import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TarifarioComponent } from './components/tarifario/tarifario';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TarifarioComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'frontend-hospital';
}