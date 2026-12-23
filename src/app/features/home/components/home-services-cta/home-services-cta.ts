import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-home-services-cta',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './home-services-cta.html',
  styleUrl: './home-services-cta.scss',
})
export class HomeServicesCta {}
