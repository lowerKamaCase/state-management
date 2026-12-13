export const MAX_PREPARATION_TASK_TITLE_LENGTH = 100;

export function parsePreparationTaskTitle(rawTitle: string): string | null {
  const title = rawTitle.trim();
  if (title.length === 0 || title.length > MAX_PREPARATION_TASK_TITLE_LENGTH) {
    return null;
  }
  return title;
}
