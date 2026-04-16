import type { CatalogItem } from '@/domain/types/types';

const BASE_URL_KEY = 'pokemon_base_url';

function getBaseUrl(): string {
  const stored = localStorage.getItem(BASE_URL_KEY);
  if (!stored) throw new Error('Base URL not configured');
  return stored;
}

export async function fetchCatalog(): Promise<CatalogItem[]> {
  const base = getBaseUrl();
  const res = await fetch(`${base}/catalog/list`);
  if (!res.ok) throw new Error('Failed to fetch catalog');
  return res.json();
}

export async function fetchPokemonDetail(id: number): Promise<unknown> {
  const base = getBaseUrl();
  const res = await fetch(`${base}/catalog/list/${id}`);
  if (!res.ok) throw new Error('Failed to fetch pokemon detail');
  return res.json();
}