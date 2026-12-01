import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmailService } from '../../services/email.service';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, SectionHeaderComponent, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly emailService = inject(EmailService);

  readonly linkedInUrl = 'https://www.linkedin.com/in/vishwaraj-magar-a16b543a1';
  readonly whatsAppUrl = 'https://wa.me/919172776574';
  readonly phoneDisplay = '+91 9172776574';
  readonly phoneTel = 'tel:+919172776574';

  submitting = false;
  successMessage = '';
  errorMessage = '';

  readonly form = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.maxLength(50)]],
    lastName: ['', [Validators.required, Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(256)]],
    subject: ['', [Validators.required, Validators.maxLength(200)]],
    message: ['', [Validators.required, Validators.maxLength(4000)]]
  });

  async submit(): Promise<void> {
    if (this.submitting) {
      return;
    }

    this.successMessage = '';
    this.errorMessage = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage = 'Please complete all required fields with valid information.';
      return;
    }

    const value = this.form.getRawValue();
    this.submitting = true;

    try {
      await this.emailService.sendContactMessage({
        firstName: value.firstName.trim(),
        lastName: value.lastName.trim(),
        email: value.email.trim(),
        subject: value.subject.trim(),
        message: value.message.trim()
      });
      this.successMessage = 'MESSAGE SENT SUCCESSFULLY';
      this.form.reset({
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      const err = error as { status?: number; text?: string; message?: string };
      console.error('EmailJS failed:', error);
      console.error('EmailJS status:', err?.status);
      console.error('EmailJS text:', err?.text ?? err?.message);
      this.errorMessage = 'UNABLE TO SEND MESSAGE';
    } finally {
      this.submitting = false;
    }
  }

  hasError(controlName: 'firstName' | 'lastName' | 'email' | 'subject' | 'message'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }
}
