import {Size} from './Size';

export interface Payment {
  id: string;
  reference: string;
  amount: number;
  date: Date;
  status: string;
  size: Size;
  applicationId: string;
}
