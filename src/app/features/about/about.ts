import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { CtaBand } from '../../shared/components/cta-band/cta-band';
import { ATTORNEYS, FIRM, VALUES } from '../../shared/data/firm.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, PageHero, SectionHeading, CtaBand],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  firm = FIRM;
  values = VALUES;
  attorneys = ATTORNEYS;
}
