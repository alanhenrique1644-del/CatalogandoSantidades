import categoryData from './categorias.json';
import { asset } from '../lib/assets';

// Cada JSON da pasta santos cria uma página, um cartão e uma entrada na busca.
const profiles = import.meta.glob('./santos/*.json', {
  eager: true,
  import: 'default',
});

export const saints = Object.values(profiles)
  .sort(
    (a, b) =>
      (a.order ?? Infinity) - (b.order ?? Infinity) ||
      a.name.localeCompare(b.name, 'pt-BR'),
  )
  .map((profile) => ({
    ...profile,
    image: asset(profile.image),
    hover: profile.hover ? asset(profile.hover) : undefined,
  }));

export const categories = categoryData.map((category) => ({
  ...category,
  image: asset(category.image),
}));

export const popular = saints
  .filter((saint) => saint.popularOrder != null)
  .sort((a, b) => a.popularOrder - b.popularOrder);

export function normalize(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function saintsInCategory(id) {
  return saints.filter((saint) => saint.categories.includes(id));
}
