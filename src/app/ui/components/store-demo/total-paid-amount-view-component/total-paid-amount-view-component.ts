import {Component, inject} from '@angular/core';
import {PaymentFacadeService} from '../../../../data/facades/payment-facade-service';

@Component({
  selector: 'app-total-paid-amount-view-component',
  imports: [],
  templateUrl: './total-paid-amount-view-component.html',
  styleUrl: './total-paid-amount-view-component.scss'
})
export class TotalPaidAmountViewComponent {
    paymentFacade = inject(PaymentFacadeService);

    totalPaidPayments = this.paymentFacade.totalPaidPaymentsAmount;
}
