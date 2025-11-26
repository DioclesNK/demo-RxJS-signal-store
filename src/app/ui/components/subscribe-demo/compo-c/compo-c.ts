import {Component, inject} from '@angular/core';

import {map, Observable} from 'rxjs';
import {AsyncPipe} from '@angular/common';
import {PaymentService} from '../../../../data/services/payment-service';
import {Payment} from '../../../../data/model/Payment';

@Component({
  selector: 'app-compo-c',
  imports: [
    AsyncPipe
  ],
  templateUrl: './compo-c.html',
  styleUrl: './compo-c.scss'
})
export class CompoC {
  paymentService = inject(PaymentService);

  paidPayments$: Observable<Payment[]>;

  constructor() {
    this.paidPayments$ = this.paymentService.getAllPayments().pipe(
      map((payments: Payment[]) => payments.filter(p => p.status === 'PAID'))
    );
  }

  getAllPaidPayments() {
    this.paidPayments$ = this.paymentService.getAllPayments().pipe(
      map((payments: Payment[]) => payments.filter(p => p.status === 'PAID'))
    );
  }
}
