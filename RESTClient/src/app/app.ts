import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  year: number = new Date().getFullYear();

  colp: string = '';

  /**
   * Toggles the mobile menu on and off
   */
  toggle(): void {
    this.colp = this.colp === 'collapse' ? '' : 'collapse';
  }
}
