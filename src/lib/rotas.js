export const SITE_NAME = 'Catalogando Santidades';

export function href(path = '') {
  return '#/' + path;
}

export function go(path) {
  window.location.hash = href(path);
}

export function readRoute() {
  return window.location.hash
    .replace(/^#\/?/, '')
    .split('?')[0]
    .replace(/\/+$/, '');
}
