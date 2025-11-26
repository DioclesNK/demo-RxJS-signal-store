import {GenericState} from './GenericState';

export type PaymentState = GenericState & { selectedApplicationId: string | null };
