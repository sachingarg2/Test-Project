import {types, Instance, onSnapshot} from 'mobx-state-tree';
import {CounterModel} from './counterStore';

/**
 * RootStore — single source of truth for the entire app state.
 * Add new sub-stores here as the app grows.
 */
export const RootStoreModel = types
  .model('RootStore', {
    counterStore: types.optional(CounterModel, {}),
    // Add more stores here, e.g.:
    // authStore: types.optional(AuthModel, {}),
    // profileStore: types.optional(ProfileModel, {}),
  })
  .actions(self => ({
    /**
     * Reset all stores back to their defaults.
     */
    resetAll() {
      self.counterStore.reset();
    },
  }));

export type IRootStore = Instance<typeof RootStoreModel>;
