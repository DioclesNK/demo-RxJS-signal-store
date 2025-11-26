import {patchState, signalStore, withComputed, withHooks, withMethods, withState} from '@ngrx/signals';
import {computed, inject} from '@angular/core';
import {addEntities, addEntity, withEntities} from '@ngrx/signals/entities';
import {rxMethod} from '@ngrx/signals/rxjs-interop';
import {debounceTime, distinctUntilChanged, pipe, switchMap, tap} from 'rxjs';
import {tapResponse} from '@ngrx/operators';
import {Payment} from '../model/Payment';
import {PaymentService} from '../services/payment-service';
import {PaymentState} from './state/PaymentState';

const initialState: PaymentState = {
  isLoading: false,
  error: null,
  selectedApplicationId: null,
};

export const PaymentStore = signalStore(
  {providedIn: 'root'},
  withState(initialState),

  withEntities<Payment>(),

  withComputed(({entities, selectedApplicationId}) => ({
    paidPayments: computed(() => entities().filter(pay => pay.status === 'PAID')),
    unpaidCount: computed(() => entities()
      .filter(pay => pay.status !== 'PAID')
      .map(pay => pay.amount)
      .reduce((a, b) => a + b, 0)),
    paidCount: computed(() => entities()
      .filter(pay => pay.status === 'PAID')
      .map(pay => pay.amount)
      .reduce((a, b) => a + b, 0)),
    paymentsByApplication: computed(() => {
      const selectedAppId = selectedApplicationId();
      return selectedAppId
        ? entities().filter(pay => pay.applicationId === selectedAppId)
        : [];
    })
  })),

  withMethods((store, paymentService = inject(PaymentService)) => ({
    loadPayments: rxMethod<void>(
      pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => patchState(store, {isLoading: true, error: null})),
        switchMap(() => {
          return paymentService.getAllPayments().pipe(
            tapResponse({
              next: (payments) => patchState(store, addEntities(payments), {isLoading: false}),
              error: (err) => {
                patchState(store, {
                  isLoading: false,
                  error: err instanceof Error ? err.message : 'Unknown error',
                });
                console.error(err);
              },
            })
          );
        })
      )
    ),
    addPayment: rxMethod<Omit<Payment, 'id'>>(
      pipe(
        tap(() => patchState(store, {isLoading: true})),
        switchMap((payment) =>
          paymentService.createPayment(payment).pipe(
            tapResponse({
              next: (createdPayment) => {
                patchState(store, addEntity(createdPayment), {isLoading: false})
              },
              error: (err) => {
                patchState(store, {
                  isLoading: false,
                  error: err instanceof Error ? err.message : 'Unknown error'
                });
                console.error('Erreur lors de la création de la facture', err); //todo: display error msg to the screen
              },
            })
          )
        )
      )
    ),
    setSelectedApplicationId(applicationId: string) {
      patchState(store, {selectedApplicationId: applicationId});
    }
  })),

  withHooks((store) => ({
      onInit() {
        store.loadPayments();
      }
    })
  )
);
