export const PRIMARY_NAV = [
  { href: '/', label: 'Home' },
  { href: '/portfolio/', label: 'Portfolio' },
  { href: '/experience/', label: 'Experience' },
  { href: '/education/', label: 'Education' },
  { href: '/resume/', label: 'Resume' },
] as const;

export function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(href);
}
