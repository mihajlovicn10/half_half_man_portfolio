/** Higher value = newer. Keeps project lists newest-first. */
export const PROJECT_SORT_ORDER = {
  minivod: 100,
  'minivod-mobile': 99,
  portfolio: 90,
  welearngreek: 80,
  secureaccess: 70,
  bughunters: 60,
  webflow: 50,
};

export const getProjectSortOrder = (slug) => PROJECT_SORT_ORDER[slug] ?? 0;

export const sortProjectsNewestFirst = (projects) =>
  [...projects].sort((a, b) => getProjectSortOrder(b.slug) - getProjectSortOrder(a.slug));
