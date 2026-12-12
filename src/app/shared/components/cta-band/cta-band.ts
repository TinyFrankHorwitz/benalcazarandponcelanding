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
  @Input() eyebrow = 'Primera consulta gratuita';
  @Input() title = 'Cuéntenos su caso. Nosotros escuchamos.';
  @Input() text =
    'Agende una conversación con nuestro equipo y reciba una primera evaluación de su situación, sin costo ni compromiso.';
  @Input() buttonLabel = 'Agendar consulta';
  @Input() link = '/contacto';
}
