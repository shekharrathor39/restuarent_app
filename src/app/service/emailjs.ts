import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';

@Injectable({ providedIn: 'root' })
export class EmailService {
  // 🔴 REPLACE THESE WITH YOUR ACTUAL EMAILJS VALUES
  private SERVICE_ID = 'service_2xo8xqp'; // From EmailJS → Email Services
  private TEMPLATE_ID = 'template_pd925xs'; // From EmailJS → Email Templates
  // private PUBLIC_KEY = 'YOYN61cPJs8rj0azX_';
  private PUBLIC_KEY = 'OYN61cPJs8rj0azX_'; // From EmailJS → Account → Public Key

  constructor() {
    // Initialize EmailJS once with your public key
    emailjs.init(this.PUBLIC_KEY);
  }

  sendWelcomeEmail(name: string, email: string, phone: string): Promise<void> {
    const templateParams = {
      to_name: name,
      to_email: email,
      to_phone: phone,
      from_name: 'FoodieHub Team',
    };

    return emailjs
      .send(this.SERVICE_ID, this.TEMPLATE_ID, templateParams)
      .then(() => {
        console.log('Welcome email sent to', email);
      })
      .catch((error) => {
        console.error('Email send failed:', error);
        // We don't throw — registration should still succeed even if email fails
      });
  }
}
 