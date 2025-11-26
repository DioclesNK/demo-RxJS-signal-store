import {
  afterEveryRender,
  Component,
  computed,
  effect,
  inject,
  linkedSignal,
  signal,
  untracked,
  WritableSignal
} from '@angular/core';
import {ParentComponent} from '../../components/signal-demo/parent-component/parent-component';
import {Payment} from '../../../data/model/Payment';
import {Size} from '../../../data/model/Size';
import {PaymentService} from '../../../data/services/payment-service';
import {PaymentFactory} from '../../../data/util/PaymentFactory';


@Component({
  selector: 'app-signal-page',
  imports: [
    ParentComponent
  ],
  templateUrl: './signal-page.html',
  styleUrl: './signal-page.scss'
})
export class SignalPage {
  paymentService = inject(PaymentService);

  private paymentId = 1;
  private paymentSize = Size.S;

  numberWritableSigA = signal<number>(0);
  numberWritableSigB = signal<number>(0);

  readOnlySig = this.numberWritableSigA.asReadonly();

  stringComputedSig = computed(() => {
    if (this.readOnlySig() < 50) {
      return 'My number lower than 50: ' + this.readOnlySig();
    } else {
      return 'The number is big enough now.. ' + this.readOnlySig();
    }
  });

  selectedPayment = signal<Payment | null>(null);
  linkedPayment: WritableSignal<Size | string> = linkedSignal({
    source: this.selectedPayment,
    computation: (pay) => {
      if (!pay) {
        return 'No payment selected';
      }
      console.log('selected payment has changed');
      return this.giveNextPaymentSize(pay.amount);
    },
  });

  // Preserve immutability
  payment = PaymentFactory.createPayment('CoolGreen');

  paymentSignal = signal<Payment[]>(Array.of(this.payment));

  paymentLinkedSignal = linkedSignal({
    source: this.paymentSignal,
    computation: () => {
      return this.paymentSignal().map(payment => ({
        ...payment,
        amount: payment.amount + 1
      }));
    }
  });

  highlightA = signal(false);
  highlightB = signal(false);
  highlightGeneric = signal(false);
  highlightLinked = signal(false);

  infoMessage: string = '';
  infoMessageUntracked: string = '';

  constructor() {

    effect(() => {
      console.log("Value changed: " + this.numberWritableSigA());
      this.infoMessage = "Value changed: " + this.numberWritableSigA();
      this.triggerHighlightGeneric();
    })

    effect(() => {
      console.log("Value changed: " + this.numberWritableSigA());
      this.infoMessageUntracked = "Value signal A changed: " + this.numberWritableSigA() + ' and signal B is ' + untracked(this.numberWritableSigB);
      this.triggerHighlightGeneric();
    })

    effect(() => {
      const newValueA = this.numberWritableSigA();
      this.triggerHighlightA();
    });

    effect(() => {
      const newValueB = this.numberWritableSigB();
      this.triggerHighlightB();
    });

    effect(() => {
      const newLinkedSignal = this.linkedPayment();

      if (this.selectedPayment()) {
        this.triggerHighlightLinked();
      }
    })
  }

  private triggerHighlightA() {
    this.highlightA.set(true);
    setTimeout(() => this.highlightA.set(false), 1500);
  }

  private triggerHighlightB() {
    this.highlightB.set(true);
    setTimeout(() => this.highlightB.set(false), 1500);
  }

  private triggerHighlightGeneric(): void {
    this.highlightGeneric.set(true);
    setTimeout(() => this.highlightGeneric.set(false), 1500);
  }

  private triggerHighlightLinked(): void {
    this.highlightLinked.set(true);
    setTimeout(() => this.highlightLinked.set(false), 1500);
  }

  plusTen() {
    this.numberWritableSigA.set(this.numberWritableSigA() + 10);
  }

  setSignalValue() {
    this.numberWritableSigA.set(21);
  }

  setSignalBValue() {
    this.numberWritableSigB.set(456);
  }

  updateSignalValue() {
    this.numberWritableSigA.update((oldValue) => oldValue + 35);
  }

  plusTenSignalB() {
    this.numberWritableSigB.update((oldValue) => oldValue + 10);
  }

  setSelectedPayment() {
    this.paymentService.getPaymentById(this.giveNextPaymentId())
      .subscribe(payment => {
        console.log(' response payment');
        console.log(JSON.stringify(payment));
        this.selectedPayment.set(payment);
      });
  }

  private giveNextPaymentId(): string {
    ++this.paymentId;
    if (this.paymentId === 4) {
      this.paymentId = 1;
    }

    return this.paymentId.toString();
  }

  private giveNextPaymentSize(amount: number) {
    if (amount < 100) {
      this.paymentSize = Size.M;
    } else if (amount < 500) {
      this.paymentSize = Size.L;
    } else if (amount < 1000) {
      this.paymentSize = Size.XL;
    } else if (amount < 10) {
      this.paymentSize = Size.S;
    }

    return this.paymentSize;
  }

  updateWithPush() {
    const paymentToAdd = PaymentFactory.createPayment('BlueEarth');

    this.paymentSignal().push(paymentToAdd); // returns the same reference in memory
  }

  updateWithCurrentPush() {
    const paymentToAdd = PaymentFactory.createPayment('MediaRed');

    this.paymentSignal.update((currentValue) => {
      currentValue.push(paymentToAdd);
      return currentValue; // returns the same reference in memory
    });
  }

  updateWithSpreadOperator() {
    const paymentToAdd = PaymentFactory.createPayment('CrossBox');

    this.paymentSignal.update((currentValue) => [
      ...currentValue,
      paymentToAdd
    ]); // returns a new reference in memory
  }
}
