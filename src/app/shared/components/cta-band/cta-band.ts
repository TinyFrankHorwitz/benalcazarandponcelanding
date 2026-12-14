import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cta-band',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './cta-band.html',
  styleUrl: './cta-band.scss'
})
export class CtaBand {
  @Input() eyebrow = '';
  @Input() title = 'Cuéntenos su caso. Nosotros escuchamos.';
  @Input() text =
    '';
  @Input() buttonLabel = 'Agendar consulta';
  @Input() link = '/contacto';
}
