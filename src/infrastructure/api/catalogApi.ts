import { z } from 'zod';
import type { CatalogItem } from '@/domain/types/types';

const BASE_URL_KEY = 'pokemon_base_url';

function getBaseUrl(): string {
  const stored = localStorage.getItem(BASE_URL_KEY);
  if (!stored) throw new Error('Base URL not configured');
  return stored;
}

const CatalogItemSchema = z.object({
  id: z.number(),
  name: z.string(),
});

const PokemonDetailSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: z.array(z.string()),
  hp: z.number(),
  maxHp: z.number(),
  attack: z.number(),
  defense: z.number(),
  speed: z.number(),
  sprite: z.string(),
});

export async function fetchCatalog(): Promise<CatalogItem[]> {
  const base = getBaseUrl();
  const res = await fetch(`${base}/catalog/list`);
  if (!res.ok) throw new Error('Failed to fetch catalog');
  const data = await res.json();
  return z.array(CatalogItemSchema).parse(data);
}

export async function fetchPokemonDetail(id: number) {
  const base = getBaseUrl();
  const res = await fetch(`${base}/catalog/list/${id}`);
  if (!res.ok) throw new Error('Failed to fetch pokemon detail');
  const data = await res.json();
  return z.array(PokemonDetailSchema).parse(data)[0];
}