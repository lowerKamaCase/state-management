import {
  carRepository,
  preparationTaskRepository,
} from './infrastructure/http/repositories';
import { CarsPage as Page } from './presentation/ui/CarsPage';

export function CarsPage() {
  return (
    <Page
      carRepository={carRepository}
      preparationTaskRepository={preparationTaskRepository}
    />
  );
}
