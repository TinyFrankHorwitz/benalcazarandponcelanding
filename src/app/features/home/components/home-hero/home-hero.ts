import { Component,Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FIRM, STATS } from '../../../../shared/data/firm.data';
import { CountUp } from '../../../../shared/directives/count-up';

@Component({
  selector: 'app-home-hero',
  standalone: true,
  imports: [RouterLink, CommonModule, CountUp],
  templateUrl: './home-hero.html',
  styleUrl: './home-hero.scss'
})
export class HomeHero {
  firm = FIRM;
  stats = STATS;
  @Input() image = '';
}
