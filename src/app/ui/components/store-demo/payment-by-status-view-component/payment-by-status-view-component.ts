import {Component, inject} from '@angular/core';
import {PaymentFacadeService} from '../../../../data/facades/payment-facade-service';

@Component({
  selector: 'app-payment-by-status-view-component',
  imports: [],
  templateUrl: './payment-by-status-view-component.html',
  styleUrl: './payment-by-status-view-component.scss'
})
export class PaymentByStatusViewComponent {
    paymentFacade = inject(PaymentFacadeService);

    paidPayments = this.paymentFacade.listOfPaidPayments;
}
