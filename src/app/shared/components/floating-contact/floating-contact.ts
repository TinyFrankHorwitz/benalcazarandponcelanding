import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FIRM } from '../../data/firm.data';
import { formatPhoneHref } from '../../modules/utils';
@Component({
  selector: 'app-floating-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './floating-contact.html',
  styleUrl: './floating-contact.scss'
})
export class FloatingContact {
  isOpen = false;
  firm = FIRM;
  formatPhoneHref = formatPhoneHref;
  toggle() {
    this.isOpen = !this.isOpen;
  }

  close() {
    this.isOpen = false;
  }
}
