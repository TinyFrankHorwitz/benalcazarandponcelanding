import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { CtaBand } from '../../shared/components/cta-band/cta-band';
import { ServiceCard } from './service-card/service-card';
import { LegalService } from './legal-service.model';
import { LEGAL_SERVICES } from './legal-services.data';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, PageHero, SectionHeading, CtaBand, ServiceCard],
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class Services {
  services: LegalService[] = LEGAL_SERVICES;

  constructor(private router: Router) {}

  onCardClick(service: LegalService) {
    this.router.navigate(['/servicios', service.id]);
  }
}
