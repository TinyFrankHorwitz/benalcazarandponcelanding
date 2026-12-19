import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { CtaBand } from '../../../shared/components/cta-band/cta-band';
import { LegalService } from '../legal-service.model';
import { LEGAL_SERVICES } from '../legal-services.data';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, CtaBand, LucideAngularModule],
  templateUrl: './service-detail.html',
  styleUrl: './service-detail.scss',
})
export class ServiceDetail implements OnInit {
  service?: LegalService;
  accentColor: string = '#473E3B'; // Tono oscuro de la paleta: contraste sobre superficie blanca

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const serviceId = params.get('id');
      const found = serviceId
        ? LEGAL_SERVICES.find(s => s.id === serviceId)
        : undefined;

      if (found) {
        this.service = { ...found };
        return;
      }

      // Si no existe el servicio, redirigir al listado
      this.router.navigate(['/servicios']);
    });
  }

  goBack(): void {
    this.router.navigate(['/servicios']);
  }
}
