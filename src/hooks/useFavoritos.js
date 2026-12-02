import { useState } from 'react';
import { saints } from '../data/catalogo';

// A chave existente preserva as histórias salvas nas versões anteriores.
const STORAGE_KEY = 'sanctus-favorites';
function readSaved() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(value)
      ? value.filter((id) => saints.some((saint) => saint.id === id))
      : [];
  } catch {
    return [];
  }
}

export default function useFavoritos() {
  const [favorites, setFavorites] = useState(readSaved);
  function toggle(id) {
    const saving = !favorites.includes(id);
    const next = saving
      ? [...favorites, id]
      : favorites.filter((item) => item !== id);
    setFavorites(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // O favorito continua disponível durante a sessão quando o armazenamento está bloqueado.
    }
    return saving;
  }
  return { favorites, toggle };
}
