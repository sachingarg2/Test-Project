import {types, Instance} from 'mobx-state-tree';

// --- Actions split into separate functions for clean separation ---

const counterActions = (self: any) => ({
  increment() {
    self.count += 1;
  },
  decrement() {
    self.count -= 1;
  },
  reset() {
    self.count = 0;
  },
});

const counterViews = (self: any) => ({
  get isZero() {
    return self.count === 0;
  },
  get displayCount() {
    return `Count: ${self.count}`;
  },
});

// --- Model ---

export const CounterModel = types
  .model('CounterStore')
  .actions(counterActions)
  .views(counterViews)
  .volatile(() => ({
    count: 0,
  }));

export type ICounterStore = Instance<typeof CounterModel>;
