import { formatDistanceToNow } from 'date-fns';

export const timeAgo = (date) => {
  try {
    return formatDistanceToNow(new Date(date), { addSuffix: true });
  } catch (error) {
    return 'Just now';
  }
};