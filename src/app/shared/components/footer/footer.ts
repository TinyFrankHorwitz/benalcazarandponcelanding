import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FIRM } from '../../data/firm.data';
import { LEGAL_SERVICES } from '../../../features/services/legal-services.data';
import { formatPhoneHref } from '../../modules/utils';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  firm = FIRM;
  year = new Date().getFullYear();
  featuredServices = LEGAL_SERVICES.slice(0, 6);
  formatPhoneHref = formatPhoneHref;
}
