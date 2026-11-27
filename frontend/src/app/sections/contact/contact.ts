import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PortfolioService } from '../../core/portfolio.service';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Field = 'name' | 'email' | 'subject' | 'message';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  readonly email = input.required<string>();

  private readonly api = inject(PortfolioService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly status = signal<Status>('idle');
  protected readonly feedback = signal('');

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.maxLength(150)],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(5000)]],
    website: [''], // honeypot, hidden from humans
  });

  protected hasError(field: Field): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || control.dirty);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.status.set('sending');
    this.api
      .sendContact(this.form.getRawValue())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.status.set('sent');
          this.feedback.set(res.detail);
          this.form.reset();
        },
        error: (err: HttpErrorResponse) => {
          this.status.set('error');
          this.feedback.set(
            err.status === 429
              ? `You've sent several messages already. Please try again later or email me at ${this.email()}.`
              : `Something went wrong. Please email me directly at ${this.email()}.`,
          );
        },
      });
  }
}
