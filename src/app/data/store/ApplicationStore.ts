import {patchState, signalStore, withComputed, withHooks, withMethods, withState} from '@ngrx/signals';
import {computed, inject} from '@angular/core';
import {addEntities, addEntity, removeAllEntities, removeEntity, withEntities} from '@ngrx/signals/entities';
import {rxMethod} from '@ngrx/signals/rxjs-interop';
import {debounceTime, distinctUntilChanged, pipe, switchMap, tap} from 'rxjs';
import {tapResponse} from '@ngrx/operators';
import {GenericState} from './state/GenericState';
import {Payment} from '../model/Payment';
import {PaymentService} from '../services/payment-service';
import {Application} from '../model/Application';
import {ApplicationService} from '../services/application-service';
import {withSelectedEntity} from './features/withSelectedEntity';

const initialState: GenericState = {
  isLoading: false,
  error: null,
};

export const ApplicationStore = signalStore(
  {providedIn: 'root'},
  withState(initialState),

  withEntities<Application>(),

  withSelectedEntity<Application>(),

  withMethods((store, applicationService = inject(ApplicationService)) => ({
      loadApplications: rxMethod<void>(
        pipe(
          debounceTime(300),
          distinctUntilChanged(),
          tap(() => patchState(store, {isLoading: true, error: null})),
          switchMap(() => {
            return applicationService.getAllApplications().pipe(
              tapResponse({
                next: (app) => patchState(store, addEntities(app), {isLoading: false}),
                error: (err) => {
                  patchState(store, {
                    isLoading: false,
                    error: err instanceof Error ? err.message : 'Unknown error'
                  });
                  console.error(err);
                },
              })
            );
          })
        )
      ),
    })
  ),

  withHooks((store) => ({
      onInit() {
        store.loadApplications();
      }
    })
  )
);
