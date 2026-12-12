import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './section-heading.html',
  styleUrl: './section-heading.scss'
})
export class SectionHeading {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() subtitle = '';
  @Input() align: 'left' | 'center' = 'left';
}
