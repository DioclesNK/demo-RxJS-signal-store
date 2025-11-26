import {Component, inject} from '@angular/core';
import {PaymentFacadeService} from '../../../../data/facades/payment-facade-service';

@Component({
  selector: 'app-payment-view-component',
  imports: [],
  templateUrl: './payments-view-component.html',
  styleUrl: './payments-view-component.scss'
})
export class PaymentsViewComponent {
    paymentFacade = inject(PaymentFacadeService);

    applications = this.paymentFacade.listOfApplications;
    paymentsOfSelectedApp = this.paymentFacade.paymentsBySelectedApplication;

    selectApplication(id: string) {
      this.paymentFacade.setSelectedApplicationId(id);
    }
}
