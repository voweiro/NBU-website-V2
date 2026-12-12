export const adminHome = '/admin/dashboard';

export const adminNavigation = [
  { label: 'Dashboard', links: [{ label: 'Overview', path: '', icon: 'overview' }] },
  { label: 'Website Content', links: [
    { label: 'Hero Slides', path: 'hero-slides', icon: 'slides' },
    { label: 'News', path: 'news', icon: 'news' },
    { label: 'N-Bulletin', path: 'bulletins', icon: 'bulletins' },
    { label: 'Library', path: 'library', icon: 'library' },
    { label: 'Media Library', path: 'media', icon: 'media' },
  ] },
  { label: 'University Directory', links: [
    { label: 'Staff Directory', path: 'staff', icon: 'staff' },
    { label: 'Principal Officers', path: 'officers', icon: 'officers' },
    { label: 'Academic Structure', path: 'academics', icon: 'academics' },
    { label: 'Academic Sessions', path: 'academic-sessions', icon: 'calendar' },
    { label: 'Non-Academic Units', path: 'units', icon: 'units' },
  ] },
  { label: 'Recruitment', links: [{ label: 'Jobs & Applications', path: 'jobs', icon: 'jobs' }] },
  { label: 'Administration', links: [{ label: 'Website Security', path: 'security', icon: 'officers' }] },
] as const;

export const adminHref = (path: string) => path ? adminHome + '/' + path : adminHome;

export function isAdminSection(pathname: string, path: string) {
  const href = adminHref(path);
  return pathname === href || Boolean(path && pathname.startsWith(href + '/'));
}

export function adminLocation(pathname: string) {
  for (const group of adminNavigation) {
    for (const link of group.links) {
      if (!isAdminSection(pathname, link.path)) continue;
      const suffix = pathname.slice(adminHref(link.path).length).split('/').filter(Boolean);
      const detail = suffix[0] === 'create' ? 'Create' : suffix[0] === 'edit' ? 'Edit'
        : suffix[0] === 'applications' ? (suffix[1] ? 'Review application' : 'Applications') : '';
      return { group: group.label, label: link.label, href: adminHref(link.path), detail };
    }
  }
  return { group: 'Dashboard', label: 'Website Admin', href: adminHome, detail: '' };
}
