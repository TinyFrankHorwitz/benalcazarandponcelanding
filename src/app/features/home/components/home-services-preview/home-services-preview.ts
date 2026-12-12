import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { ServiceCard } from '../../../services/service-card/service-card';
import { LegalService } from '../../../services/legal-service.model';
import { LEGAL_SERVICES } from '../../../services/legal-services.data';

@Component({
  selector: 'app-home-services-preview',
  standalone: true,
  imports: [CommonModule, RouterLink, SectionHeading, ServiceCard],
  templateUrl: './home-services-preview.html',
  styleUrl: './home-services-preview.scss'
})
export class HomeServicesPreview {
  services: LegalService[] = LEGAL_SERVICES.slice(0, 6);

  constructor(private router: Router) {}

  onCardClick(service: LegalService) {
    this.router.navigate(['/servicios', service.id]);
  }
}
