import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { CtaBand } from '../../../shared/components/cta-band/cta-band';
import { PageHero } from '../../../shared/components/page-hero/page-hero';
import { SectionHeading } from '../../../shared/components/section-heading/section-heading';
import { LEGAL_SERVICES } from '../legal-services.data';
import { SERVICE_BOOK_IMAGES } from './services-overview.data';

@Component({
  selector: 'app-services-overview',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule, PageHero, SectionHeading, CtaBand],
  templateUrl: './services-overview.html',
  styleUrl: './services-overview.scss',
})
export class ServicesOverview {
  readonly services = LEGAL_SERVICES;
  readonly images = SERVICE_BOOK_IMAGES;
}
