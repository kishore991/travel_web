export const actions = [
  { value: 1, key: 'Edit' },
  { value: 2, key: 'Delete' },
  { value: 3, key: 'View' },
  { value: 4, key: 'All' },
];

export const actionGroups: Record<string, Set<number>> = {
  editDelete: new Set([1, 2]),
  viewDelete: new Set([3, 2]),
  editView: new Set([1, 3]),
  view: new Set([3]),
  delete: new Set([2]),
  all: new Set([1, 2, 3]),
};
