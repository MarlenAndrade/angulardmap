import { Component, signal } from '@angular/core';
import { Usuarios } from './usuarios/usuarios';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Usuarios],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angulardmap');
}