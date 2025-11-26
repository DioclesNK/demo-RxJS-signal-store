import {Component, inject, signal} from '@angular/core';
import {map, Observable} from 'rxjs';
import {AsyncPipe, DatePipe, DecimalPipe} from '@angular/common';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {PaymentService} from '../../../../data/services/payment-service';
import {Payment} from '../../../../data/model/Payment';


@Component({
  selector: 'app-compo-d',
  imports: [
    AsyncPipe,
    DatePipe,
    DecimalPipe,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './compo-d.html',
  styleUrl: './compo-d.scss'
})
export class CompoD {
  private paymentService = inject(PaymentService);
  private fb = inject(FormBuilder);

  totalAmount$ = new Observable<number>();

  // stockage local réactif
  payments = signal<Payment[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  // id de la ligne en cours d'édition (null = aucune)
  editingId = signal<string | null>(null);

  // form pour l'édition / création
  editForm!: FormGroup;

  constructor() {
    this.loadPayments();

    this.totalAmount$ = this.paymentService.getAllPayments().pipe(
      map(payments => payments
        .map(pay => pay.amount)
        .reduce((v,p) => v + p, 0),
      ));
  }

  protected loadPayments() {
    this.loading.set(true);
    this.paymentService.getAllPayments().subscribe({
      next: (payments) => {
        this.payments.set(payments);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load payments');
        console.error(err);
        this.loading.set(false);
      }
    });
  }

  private buildForm(data?: Partial<Payment>) {
    this.editForm = this.fb.group({
      amount: [data?.amount ?? 0, [Validators.required, Validators.min(0)]],
    });
  }

  // start editing an existing payment
  edit(payment: Payment) {
    this.editingId.set(payment.id);
    this.buildForm({
      amount: payment.amount,
    });
  }

  // cancel editing
  cancel() {
    this.editingId.set(null);
    this.editForm = undefined!;
  }

  // save create or update
  save(payment: Payment) {
    console.log('submitted payment');
    console.log(payment);

    if (!this.editForm || this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }

    const raw = this.editForm.value;
    const payload: Omit<Payment, 'id'> = {
      reference: payment.reference,
      amount: Number(raw.amount),
      date: payment.date,
      status: payment.status,
      size: payment.size,
      applicationId: payment.applicationId,
    };

    console.log('payload');
    console.log(payload);

    const id = this.editingId();

    if (id) {
      // update
      this.paymentService.updatePayment(id, payload).subscribe({
        next: (updated) => {
          console.log("response update.. updated payment");
          console.log(updated);

          this.payments.update(list => list.map(p => p.id === updated.id ? updated : p));

          console.log("after update.. this.payments");
          console.log(this.payments());

          this.cancel();
        },
        error: (err) => {
          console.error(err);
          this.error.set('Failed to update payment');
        }
      });
    }
  }

  // helper for template to know if a row is in edit mode
  isEditing(id: string) {
    return this.editingId() === id;
  }

  // utility to convert Date|string to yyyy-MM-dd string for <input type="date">
  private toDateInputValue(d: Date | string): string {
    const date = (typeof d === 'string') ? new Date(d) : d;
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  getTotalAmount() {
    this.totalAmount$ = this.paymentService.getAllPayments().pipe(
      map(payments => payments
        .map(pay => pay.amount)
        .reduce((v,p) => v + p, 0),
      ));
  }
}
