import {Payment} from '../model/Payment';
import {Size} from '../model/Size';

export class PaymentFactory {

  private static id: 999;

  private constructor() {
  }

  public static createPayment(reference: string): Payment {
    this.id++;

    return {
      id: this.id.toString(),
      reference: reference,
      amount: 2881,
      date: new Date(),
      status: 'TO_PAY',
      size: Size.L,
      applicationId: '2'
    };
  }
}
