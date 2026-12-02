// A prévia independente injeta os mesmos arquivos como URLs de dados.
export function asset(file) {
  const name = /\.[a-z0-9]+$/i.test(file) ? file : file + '.webp';
  const path = './assets/' + name;
  return globalThis.__CATALOGO_ASSETS__?.[path] ?? path;
}
