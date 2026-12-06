import type { CreateCarInput } from './create-car-input';

export type CarFormErrors = Partial<Record<keyof CreateCarInput, string>>;
