import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FIRM } from '../../data/firm.data';
import { LEGAL_SERVICES } from '../../../features/services/legal-services.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  firm = FIRM;
  year = new Date().getFullYear();
  featuredServices = LEGAL_SERVICES.slice(0, 6);
}
