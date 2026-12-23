import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { MapLocation } from '../../shared/components/map-location/map-location';
import { FIRM } from '../../shared/data/firm.data';
import { LEGAL_SERVICES } from '../services/legal-services.data';
import { formatPhoneHref } from '../../shared/modules/utils';


@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, PageHero, SectionHeading, MapLocation],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  firm = FIRM;
  services = LEGAL_SERVICES;
  sent = false;
  formatPhoneHref = formatPhoneHref;
  model = {
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  };

  get serviceLabel(): string {
    const found = this.services.find(s => s.id === this.model.service);
    return found ? found.name : 'nuestra firma';
  }

  onSubmit() {
    this.sent = true;
  }

  resetForm() {
    this.sent = false;
    this.model = { name: '', email: '', phone: '', service: '', message: '' };
  }
}
