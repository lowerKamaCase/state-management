import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { VerticalSliceDataSource } from '../../../common/data-source';

export function useAddPreparationTask(
  args: { onSuccess?: () => void } & {
    addTask: VerticalSliceDataSource['addTask'];
    mode: VerticalSliceDataSource['mode'];
  },
) {
  const addTask = args.addTask;
  const mode = args.mode;
  const { onSuccess } = args;

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ carId, title }: { carId: string; title: string }) => {
      return addTask(carId, title);
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: [
          'vertical-slice-wrong-way',
          'preparation-tasks',
          mode,
          variables.carId,
        ],
      });
      void queryClient.invalidateQueries({
        queryKey: ['vertical-slice-wrong-way', 'cars', mode],
      });
      onSuccess?.();
    },
  });

  return {
    addTask: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
