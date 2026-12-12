import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-hero.html',
  styleUrl: './page-hero.scss'
})
export class PageHero {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() subtitle = '';
  /** Ruta opcional de imagen de fondo, p. ej. '/img/courthouse.jpg' */
  @Input() image = '';
}
