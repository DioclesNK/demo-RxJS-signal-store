import {computed, inject, Injectable} from '@angular/core';
import {PaymentStore} from '../store/PaymentStore';
import {ApplicationStore} from '../store/ApplicationStore';
import {Payment} from '../model/Payment';

@Injectable({
  providedIn: 'root'
})
export class PaymentFacadeService {
  private applicationStore = inject(ApplicationStore);
  private paymentStore = inject(PaymentStore);

  paymentsBySelectedApplication = computed(
    () => {
      const isLoading = this.applicationStore.isLoading || this.paymentStore.isLoading;

      const isError = this.applicationStore.error || this.paymentStore.error;

      const selectedApplication = this.applicationStore.selectedEntity();

      const paymentsByApplication = this.paymentStore.paymentsByApplication();

      return {
        isLoading,
        isError,
        selectedApplication: selectedApplication
          ? {
            ...selectedApplication,
            payments: paymentsByApplication
          }
          : null,
      };
    }
  );

  totalPaidPaymentsAmount = this.paymentStore.paidCount;
  listOfPaidPayments = this.paymentStore.paidPayments;
  listOfApplications = this.applicationStore.entities;

  setSelectedApplicationId(id: string) {
    this.applicationStore.setSelectedEntityId(id);
    this.paymentStore.setSelectedApplicationId(id);
  }

  // ===== API ACTIONS =====
  public createPayment(payment: Payment) {
    if (!payment.applicationId) {
      payment.applicationId = '1';
    }

    this.paymentStore.addPayment(payment);
  }
}
