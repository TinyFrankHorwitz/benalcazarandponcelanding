import { Component } from '@angular/core';
import { HomeHero } from './components/home-hero/home-hero';
import { HomeServicesPreview } from './components/home-services-preview/home-services-preview';
import { HomeAbout } from './components/home-about/home-about';
import { HomeTestimonials } from './components/home-testimonials/home-testimonials';
import { CtaBand } from '../../shared/components/cta-band/cta-band';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HomeHero, HomeServicesPreview, HomeAbout, HomeTestimonials, CtaBand],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}
