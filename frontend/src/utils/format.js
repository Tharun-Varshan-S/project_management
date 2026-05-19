export const formatDate = (value) => {
  if (!value) return 'No due date';
  const date = new Date(value);
  return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
};

export const formatDateTime = (value) => {
  if (!value) return '—';
  return new Date(value).toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
};

export const completionFromCounts = (done, total) => {
  if (!total) return 0;
  return Math.round((done / total) * 100);
};
