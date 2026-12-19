import type { IProductParams, ProductSortOption } from '../types/product.types';

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 12;
export const PAGE_SIZE_OPTIONS = [8, 12, 24] as const;

export const SORT_OPTIONS: { value: ProductSortOption; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Highest Rated' },
  { value: 'title-asc', label: 'Alphabetical (A–Z)' },
];

const VALID_SORT_VALUES = new Set<ProductSortOption>(
  SORT_OPTIONS.map((opt) => opt.value)
);

export interface ProductUrlState {
  q: string;
  category: string;
  sort: ProductSortOption;
  page: number;
  limit: number;
}

export function parseProductSearchParams(searchParams: URLSearchParams): ProductUrlState {
  const rawQ = searchParams.get('q')?.trim() ?? '';
  const rawCategory = rawQ ? '' : (searchParams.get('category')?.trim() ?? '');

  const rawSort = searchParams.get('sort') as ProductSortOption | null;
  const sort: ProductSortOption =
    rawSort && VALID_SORT_VALUES.has(rawSort) ? rawSort : 'default';

  const parsedPage = Number.parseInt(searchParams.get('page') ?? '', 10);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : DEFAULT_PAGE;

  const parsedLimit = Number.parseInt(searchParams.get('limit') ?? '', 10);
  const limit = PAGE_SIZE_OPTIONS.includes(parsedLimit as (typeof PAGE_SIZE_OPTIONS)[number])
    ? parsedLimit
    : DEFAULT_LIMIT;

  return {
    q: rawQ,
    category: rawCategory,
    sort,
    page,
    limit,
  };
}

export function mapSortToApiParams(
  sort: ProductSortOption
): Pick<IProductParams, 'sortBy' | 'order'> {
  switch (sort) {
    case 'price-asc':
      return { sortBy: 'price', order: 'asc' };
    case 'price-desc':
      return { sortBy: 'price', order: 'desc' };
    case 'rating-desc':
      return { sortBy: 'rating', order: 'desc' };
    case 'title-asc':
      return { sortBy: 'title', order: 'asc' };
    case 'default':
    default:
      return {};
  }
}

export function buildProductApiParams(state: ProductUrlState): IProductParams {
  const sortParams = mapSortToApiParams(state.sort);
  return {
    limit: state.limit,
    page: state.page,
    search: state.q || undefined,
    category: state.q ? undefined : state.category || undefined,
    ...sortParams,
  };
}

export function formatCategoryLabel(slug: string): string {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export interface ProductNavigationState {
  from?: string;
}

export const PRODUCTS_BASE_PATH = '/products';

export function resolveProductsBackPath(state: unknown): string {
  if (state && typeof state === 'object' && 'from' in state) {
    const { from } = state as ProductNavigationState;
    if (
      typeof from === 'string' &&
      (from === PRODUCTS_BASE_PATH || from.startsWith(`${PRODUCTS_BASE_PATH}?`))
    ) {
      return from;
    }
  }
  return PRODUCTS_BASE_PATH;
}
