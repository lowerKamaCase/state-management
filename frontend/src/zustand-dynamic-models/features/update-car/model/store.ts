import { useState } from 'react';
import { create } from 'zustand';
import { updateCar } from '../../../../shared/entities/car/api/carsApi';
import type { UpdateCarInput } from '../../../../shared/entities/car/model/types';
import type { UpdateCarContract } from '../../../../shared/features/update-car/model/contract';

interface UpdateCarState {
  readonly isPending: boolean;
  readonly error: string | null;
  readonly updateCar: (payload: {
    readonly id: string;
    readonly input: UpdateCarInput;
  }) => Promise<void>;
}

function createUpdateCarStore() {
  const useInternalStore = create<UpdateCarState>((set) => {
    return {
      isPending: false,
      error: null,
      updateCar: async (payload) => {
        set({ isPending: true, error: null });
        try {
          await updateCar(payload);
        } catch (e) {
          set({ error: (e as Error).message });
          throw e;
        } finally {
          set({ isPending: false });
        }
      },
    };
  });
  return function useReadonlyStore<Selected>(
    selector: (state: UpdateCarState) => Selected,
  ) {
    return useInternalStore(selector);
  };
}

export function useUpdateCar() {
  const [useUpdateCarStore] = useState(() => {
    return createUpdateCarStore();
  });
  const updateCarAction = useUpdateCarStore((s) => {
    return s.updateCar;
  });
  const isPending = useUpdateCarStore((s) => {
    return s.isPending;
  });
  const error = useUpdateCarStore((s) => {
    return s.error;
  });
  return { updateCar: updateCarAction, isPending, error };
}

const _typecheck: UpdateCarContract = { useUpdateCar };
void _typecheck;
