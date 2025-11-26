import {Component, DestroyRef, inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {PaymentService} from '../../../../data/services/payment-service';
import {Payment} from '../../../../data/model/Payment';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {interval, mergeMap, switchMap, take} from 'rxjs';


@Component({
  selector: 'app-compo-a',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './compo-a.html',
  styleUrl: './compo-a.scss'
})
export class CompoA {
  paymentService = inject(PaymentService);
  fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);

  form!: FormGroup;

  constructor() {
    this.initFormGroup();
  }

  payments: Payment[] = [];

  getAllPayments() {
    this.paymentService.getAllPayments()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: payments => {
          this.payments = payments;
        },
        error: error => {
          console.error('Error when getting all payements', error);
        }
      });
  }

  submit() {
    if (this.form.invalid) return;

    const payment: Omit<Payment, 'id'> = this.form.value;
    this.paymentService.createPayment(payment).subscribe({
      next: (createdPayment) => {
        this.payments.push(createdPayment);

        this.form.reset({date: new Date().toISOString().substring(0, 10), status: 'TO_PAY', amount: 0, reference: ''});
        this.form.markAsUntouched();
      },
      error: (err) => console.error('Error creating payment:', err),
    });
  }

  private initFormGroup() {
    this.form = this.fb.group({
      reference: ['', Validators.required],
      amount: [0, [Validators.required, Validators.min(1)]],
      date: [new Date().toISOString().substring(0, 10), Validators.required],
      status: ['TO_PAY', Validators.required],
    });
  }
}
