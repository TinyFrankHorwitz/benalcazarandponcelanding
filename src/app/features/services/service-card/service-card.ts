import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { LegalService } from '../legal-service.model';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './service-card.html',
  styleUrl: './service-card.scss'
})
export class ServiceCard {
  @Input() service!: LegalService;
  @Input() index = 0;
  @Output() cardClick = new EventEmitter<void>();

  get number(): string {
    return String(this.index + 1).padStart(2, '0');
  }
}
