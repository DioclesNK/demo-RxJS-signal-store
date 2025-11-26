import {Component, DestroyRef, inject, signal} from '@angular/core';

import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {DatePipe, DecimalPipe} from '@angular/common';
import {PaymentService} from '../../../../data/services/payment-service';
import {Payment} from '../../../../data/model/Payment';
import {takeUntil} from 'rxjs';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-compo-b',
  imports: [
    ReactiveFormsModule,
    DecimalPipe,
    DatePipe
  ],
  templateUrl: './compo-b.html',
  styleUrl: './compo-b.scss'
})
export class CompoB {
  private fb = inject(FormBuilder);
  private paymentService = inject(PaymentService);

  private destroyRef = inject(DestroyRef);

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
  }

  protected loadPayments() {
    this.loading.set(true);
    this.paymentService.getAllPayments()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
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
    // date en input yyyy-MM-dd
    const dateValue = data?.date ? this.toDateInputValue(data.date) : this.toDateInputValue(new Date());
    this.editForm = this.fb.group({
      reference: [data?.reference ?? '', Validators.required],
      amount: [data?.amount ?? 0, [Validators.required, Validators.min(0)]],
      date: [dateValue, Validators.required],
      status: [data?.status ?? 'TO_PAY', Validators.required]
    });
  }

  // start editing an existing payment
  edit(payment: Payment) {
    this.editingId.set(payment.id);
    this.buildForm({
      reference: payment.reference,
      amount: payment.amount,
      date: payment.date,
      status: payment.status
    });
  }

  // cancel editing
  cancel() {
    this.editingId.set(null);
    this.editForm = undefined!;
  }

  // save create or update
  save(payment?: Payment) {
    if (!this.editForm || this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }

    const raw = this.editForm.value;
    const payload: Omit<Payment, 'id'> = {
      reference: raw.reference,
      amount: Number(raw.amount),
      date: new Date(raw.date),
      status: raw.status,
      size: raw.size,
      applicationId: raw.applicationId,
    };

    console.log('payload');
    console.log(payload);

    const id = this.editingId();

    if (id) {
      // update
      this.paymentService.updatePayment(id, payload).subscribe({
        next: (updated) => {
          this.payments.update(list => list.map(p => p.id === updated.id ? updated : p));
          this.cancel();
        },
        error: (err) => {
          console.error(err);
          this.error.set('Failed to update payment');
        }
      });
    }
  }

  // delete
  delete(payment: Payment) {
    if (!confirm(`Delete payment ${payment.reference}?`)) return;
    this.paymentService.deletePayment(payment.id).subscribe({
      next: () => {
        this.payments.update(list => list.filter(p => p.id !== payment.id));
      },
      error: (err) => {
        console.error(err);
        this.error.set('Failed to delete payment');
      }
    });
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
}
