import {afterEveryRender, Component, inject} from '@angular/core';
import {PaymentFacadeService} from '../../../data/facades/payment-facade-service';
import {
  ApplicationsViewComponent
} from '../../components/store-demo/applications-view-component/applications-view-component';
import {PaymentsViewComponent} from '../../components/store-demo/payments-view-component/payments-view-component';
import {
  PaymentByStatusViewComponent
} from '../../components/store-demo/payment-by-status-view-component/payment-by-status-view-component';
import {
  TotalPaidAmountViewComponent
} from '../../components/store-demo/total-paid-amount-view-component/total-paid-amount-view-component';

@Component({
  selector: 'app-store-page',
  imports: [
    ApplicationsViewComponent,
    PaymentsViewComponent,
    PaymentByStatusViewComponent,
    TotalPaidAmountViewComponent
  ],
  templateUrl: './store-page.html',
  styleUrl: './store-page.scss'
})
export class StorePage {
  private applicationFacade = inject(PaymentFacadeService);

  payments= this.applicationFacade.paymentsBySelectedApplication().selectedApplication;
}
