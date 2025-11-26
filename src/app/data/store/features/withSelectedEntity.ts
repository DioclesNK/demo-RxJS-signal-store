import {patchState, signalStoreFeature, type, withComputed, withMethods, withState} from '@ngrx/signals';
import {EntityId, EntityState} from '@ngrx/signals/entities';
import {SelectedEntityState} from '../state/SelectedEntityState';
import {computed} from '@angular/core';

export function withSelectedEntity<Entity>() {
  return signalStoreFeature(
    {state: type<EntityState<Entity>>()},
    withState<SelectedEntityState>({selectedEntityId: null}),
    withComputed(({entityMap, selectedEntityId}) => ({
      selectedEntity: computed(() => {
        const selectedId = selectedEntityId();
        return selectedId ? entityMap()[selectedId] : null;
      })
    })),
    withMethods((store) => ({
      setSelectedEntityId: (selectedEntityId: EntityId | null) => {
        patchState(store, {selectedEntityId});
      }
    }))
  );
}
