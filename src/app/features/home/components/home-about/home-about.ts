import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { STATS } from '../../../../shared/data/firm.data';
import { CountUp } from '../../../../shared/directives/count-up';

@Component({
  selector: 'app-home-about',
  standalone: true,
  imports: [CommonModule, RouterLink, SectionHeading, CountUp],
  templateUrl: './home-about.html',
  styleUrl: './home-about.scss'
})
export class HomeAbout {
  stats = STATS;
}
