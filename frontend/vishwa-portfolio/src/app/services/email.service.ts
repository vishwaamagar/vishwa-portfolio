import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';
import { environment } from '../../environments/environment';

export interface ContactMessage {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class EmailService {
  private initialized = false;

  private ensureInit(): void {
    if (this.initialized) {
      return;
    }

    const { publicKey } = environment.emailjs;
    if (!publicKey || publicKey === 'YOUR_PUBLIC_KEY') {
      throw new Error(
        'EmailJS public key is missing. Replace YOUR_PUBLIC_KEY in src/environments/environment.production.ts and environment.ts.'
      );
    }

    emailjs.init({ publicKey });
    this.initialized = true;
  }

  async sendContactMessage(payload: ContactMessage): Promise<void> {
    const { serviceId, templateId } = environment.emailjs;

    if (!serviceId || serviceId === 'YOUR_SERVICE_ID') {
      throw new Error(
        'EmailJS service ID is missing. Replace YOUR_SERVICE_ID in src/environments/environment.production.ts and environment.ts.'
      );
    }

    if (!templateId || templateId === 'YOUR_TEMPLATE_ID') {
      throw new Error(
        'EmailJS template ID is missing. Replace YOUR_TEMPLATE_ID in src/environments/environment.production.ts and environment.ts.'
      );
    }

    this.ensureInit();
    const { publicKey } = environment.emailjs;

    await emailjs.send(
      serviceId,
      templateId,
      {
        first_name: payload.firstName,
        last_name: payload.lastName,
        from_name: `${payload.firstName} ${payload.lastName}`.trim(),
        reply_to: payload.email,
        email: payload.email,
        subject: payload.subject,
        message: payload.message
      },
      { publicKey }
    );
  }
}
