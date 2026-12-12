import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { TESTIMONIALS } from '../../../../shared/data/firm.data';

@Component({
  selector: 'app-home-testimonials',
  standalone: true,
  imports: [CommonModule, SectionHeading],
  templateUrl: './home-testimonials.html',
  styleUrl: './home-testimonials.scss'
})
export class HomeTestimonials {
  testimonials = TESTIMONIALS;
}
