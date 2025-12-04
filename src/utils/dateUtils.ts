import { differenceInDays, startOfDay, isToday, isTomorrow, isPast } from 'date-fns';

export const getDueStatus = (dueDate: Date): {
  isOverdue: boolean;
  isDueToday: boolean;
  isDueSoon: boolean;
  daysUntilDue: number;
} => {
  const today = startOfDay(new Date());
  const due = startOfDay(dueDate);
  const daysUntilDue = differenceInDays(due, today);

  return {
    isOverdue: isPast(due) && !isToday(due),
    isDueToday: isToday(due),
    isDueSoon: daysUntilDue > 0 && daysUntilDue <= 7,
    daysUntilDue,
  };
};

export const formatDueDate = (dueDate: Date): string => {
  const { isOverdue, isDueToday, daysUntilDue } = getDueStatus(dueDate);

  if (isOverdue) {
    const daysOverdue = Math.abs(daysUntilDue);
    return daysOverdue === 1 ? '1 day overdue' : `${daysOverdue} days overdue`;
  }

  if (isDueToday) {
    return 'Today';
  }

  if (isTomorrow(dueDate)) {
    return 'Tomorrow';
  }

  if (daysUntilDue === 0) {
    return 'Today';
  }

  if (daysUntilDue > 0) {
    return daysUntilDue === 1 ? 'In 1 day' : `In ${daysUntilDue} days`;
  }

  return '';
};
