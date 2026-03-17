import React, {createContext, useContext} from 'react';
import {IRootStore, RootStoreModel} from './rootStore';

// Create the root store instance
const rootStore = RootStoreModel.create({});

// React context so any component can access the store
const StoreContext = createContext<IRootStore>(rootStore);

/**
 * Wrap your app with this provider at the top level.
 */
export const StoreProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => (
  <StoreContext.Provider value={rootStore}>{children}</StoreContext.Provider>
);

/**
 * Hook to access the root store from any component.
 * Usage: const { counterStore } = useStore();
 */
export const useStore = (): IRootStore => {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return store;
};
