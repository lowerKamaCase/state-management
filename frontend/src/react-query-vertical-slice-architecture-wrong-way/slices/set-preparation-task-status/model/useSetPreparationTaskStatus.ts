import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { VerticalSliceDataSource } from '../../../common/data-source';
import type { PreparationTaskStatus } from '../../../common/preparation-task';

export function useSetPreparationTaskStatus(args: {
  setTaskStatus: VerticalSliceDataSource['setTaskStatus'];
  mode: VerticalSliceDataSource['mode'];
}) {
  const setTaskStatus = args.setTaskStatus;
  const mode = args.mode;

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({
      carId,
      taskId,
      status,
    }: {
      carId: string;
      taskId: string;
      status: PreparationTaskStatus;
    }) => {
      return setTaskStatus(carId, taskId, status);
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
    },
  });

  return {
    setStatus: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error?.message ?? null,
  };
}
