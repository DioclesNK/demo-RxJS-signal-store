import {HttpClient} from '@angular/common/http';
import {inject, Injectable} from '@angular/core';
import {Payment} from '../model/Payment';
import {exhaustMap, Observable, switchMap, tap, timer} from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  httpClient = inject(HttpClient);

  public getAllPayments() {
    return this.httpClient.get<Payment[]>('/api/payments');
  }

  public getPaymentById(id: string): Observable<Payment> {
    return this.httpClient.get<Payment>(`/api/payments/${id}`);
  }

  public createPayment(payment: Omit<Payment, 'id'>) {
    return this.httpClient.post<Payment>('/api/payment/create', payment);
  }

  updatePayment(id: string, payload: Omit<Payment, 'id'>): Observable<Payment> {
    return this.httpClient.patch<Payment>(`/api/payment/${id}`, payload);
  }

  deletePayment(id: string) {
    return this.httpClient.delete(`/api/payment/${id}`, {});
  }
}
