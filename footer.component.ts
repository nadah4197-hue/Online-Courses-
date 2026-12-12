import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  email = '';
  newsletterMessage = '';
  submitNewsletter(): void {
    this.newsletterMessage = 'This is a front-end demo. No subscription has been submitted.';
  }
}
