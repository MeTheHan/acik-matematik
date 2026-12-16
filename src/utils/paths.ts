// BASE_URL'e duyarlı bağlantı yardımcıları (GitHub Pages alt dizin dağıtımı için)
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path = '/') => `${base}${path.startsWith('/') ? path : '/' + path}`;

export const REPO_URL = 'https://github.com/MeTheHan/acik-matematik';
export const SITE_NAME = 'Açık Matematik';
