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
  private emailJsInitialized = false;

  async sendContactMessage(payload: ContactMessage): Promise<void> {
    if (this.isEmailJsConfigured()) {
      await this.sendWithEmailJs(payload);
      return;
    }

    await this.sendWithFormSubmit(payload);
  }

  private isEmailJsConfigured(): boolean {
    const { serviceId, templateId, publicKey } = environment.emailjs;
    return (
      this.isConfiguredValue(serviceId, 'YOUR_SERVICE_ID') &&
      this.isConfiguredValue(templateId, 'YOUR_TEMPLATE_ID') &&
      this.isConfiguredValue(publicKey, 'YOUR_PUBLIC_KEY')
    );
  }

  private isConfiguredValue(value: string | undefined, placeholder: string): boolean {
    return !!value && value !== placeholder;
  }

  private async sendWithEmailJs(payload: ContactMessage): Promise<void> {
    const { serviceId, templateId, publicKey } = environment.emailjs;
    this.ensureEmailJsInit(publicKey);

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

  private ensureEmailJsInit(publicKey: string): void {
    if (this.emailJsInitialized) {
      return;
    }

    emailjs.init({ publicKey });
    this.emailJsInitialized = true;
  }

  private async sendWithFormSubmit(payload: ContactMessage): Promise<void> {
    const recipient = environment.contact?.recipientEmail?.trim();
    if (!recipient) {
      throw new Error('Contact recipient email is not configured.');
    }

    const name = `${payload.firstName} ${payload.lastName}`.trim();
    const body = new FormData();
    body.append('name', name);
    body.append('email', payload.email);
    body.append('_replyto', payload.email);
    body.append('_subject', `Portfolio contact: ${payload.subject}`);
    body.append('subject', payload.subject);
    body.append('message', payload.message);
    body.append('_template', 'table');
    body.append('_captcha', 'false');
    body.append('_honey', '');
    body.append('_blacklist', '');

    let response: Response;
    try {
      response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body
      });
    } catch {
      throw new Error(
        'Could not reach the email service. Check your internet connection and try again.'
      );
    }

    let data: { success?: boolean | string; message?: string } = {};
    try {
      data = (await response.json()) as { success?: boolean | string; message?: string };
    } catch {
      data = {};
    }

    const serviceMessage = String(data.message || '');
    const lowered = serviceMessage.toLowerCase();
    const succeeded = String(data.success).toLowerCase() === 'true';

    if (lowered.includes('activate') || lowered.includes('confirm') || lowered.includes('web server')) {
      throw new Error(
        `Check ${recipient} (and Spam) for a FormSubmit email and click Activate Form. Until that link is clicked, messages will not arrive in the inbox.`
      );
    }

    if (response.ok && succeeded) {
      return;
    }

    throw new Error(
      serviceMessage ||
        `The email service rejected the message (${response.status}). Please try again or email ${recipient} directly.`
    );
  }
}
