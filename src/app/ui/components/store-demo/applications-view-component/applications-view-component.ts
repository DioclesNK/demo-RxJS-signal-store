import {Component, inject} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {ApplicationStore} from '../../../../data/store/ApplicationStore';
import {PaymentFacadeService} from '../../../../data/facades/payment-facade-service';
import {Payment} from '../../../../data/model/Payment';


@Component({
  selector: 'app-applications-view-component',
    imports: [
        FormsModule,
        ReactiveFormsModule
    ],
  templateUrl: './applications-view-component.html',
  styleUrl: './applications-view-component.scss'
})
export class ApplicationsViewComponent {
  applicationStore = inject(ApplicationStore);
  paymentFacade = inject(PaymentFacadeService);
  fb = inject(FormBuilder);

  form!: FormGroup;

  constructor() {
    this.initFormGroup();
  }

  applications = this.applicationStore.entities;

  submit() {
    if (this.form.invalid) return;

    const payment: Payment = this.form.value;

    this.paymentFacade.createPayment(payment);

    this.form.reset({ date: new Date().toISOString().substring(0, 10), status: 'TO_PAY', amount: 0, reference: '', applicationId: '1' });
    this.form.markAsUntouched();
  }

  private initFormGroup() {
    this.form = this.fb.group({
      reference: ['', Validators.required],
      amount: [0, [Validators.required, Validators.min(1)]],
      date: [new Date().toISOString().substring(0, 10), Validators.required],
      status: ['TO_PAY', Validators.required],
      applicationId: ['1', Validators.required],
    });
  }
}
