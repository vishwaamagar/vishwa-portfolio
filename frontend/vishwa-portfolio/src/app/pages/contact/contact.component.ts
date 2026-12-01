import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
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
  private readonly cdr = inject(ChangeDetectorRef);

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
    message: ['', [Validators.required, Validators.maxLength(4000)]],
    botcheck: [false]
  });

  async submit(): Promise<void> {
    if (this.submitting) {
      return;
    }

    this.successMessage = '';
    this.errorMessage = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage = 'Please complete name, email, subject, and message with valid information.';
      this.cdr.markForCheck();
      return;
    }

    const value = this.form.getRawValue();
    if (value.botcheck) {
      this.cdr.markForCheck();
      return;
    }

    this.submitting = true;
    this.cdr.markForCheck();

    try {
      await this.emailService.sendContactMessage({
        firstName: value.firstName.trim(),
        lastName: value.lastName.trim(),
        email: value.email.trim(),
        subject: value.subject.trim(),
        message: value.message.trim()
      });
      this.successMessage =
        'MESSAGE SENT SUCCESSFULLY. If it is not in the inbox, check the Spam/Promotions folder for FormSubmit.';
      this.form.reset({
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        message: '',
        botcheck: false
      });
    } catch (error) {
      const err = error as { message?: string };
      console.error('Contact form failed:', error);
      this.errorMessage =
        err?.message ||
        'Unable to send the message right now. Please email vishwarajmagar09@gmail.com directly.';
    } finally {
      this.submitting = false;
      this.cdr.markForCheck();
    }
  }

  hasError(controlName: 'firstName' | 'lastName' | 'email' | 'subject' | 'message'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }
}
