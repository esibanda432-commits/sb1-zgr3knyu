import { routes } from './data/routes.mjs';

export const SITE_URL = 'https://renvra-group.com';
export const pageMeta = (path: string) => routes.find(r => r.path === path) ?? routes[0];
