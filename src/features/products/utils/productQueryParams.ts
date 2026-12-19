import type {
  IProductParams,
  ProductDetailDisplayMode,
  ProductSortOption,
  ProductViewMode,
} from '@/features/products/types/product.types';

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 12;
export const DEFAULT_VIEW: ProductViewMode = 'paginated';
export const DEFAULT_DETAIL_MODE: ProductDetailDisplayMode = 'page';
export const PAGE_SIZE_OPTIONS = [8, 12, 24] as const;

export const VIEW_OPTIONS: { value: ProductViewMode; label: string; description: string }[] = [
  {
    value: 'paginated',
    label: 'Paginated view',
    description: 'Browse products page by page',
  },
  {
    value: 'infinite',
    label: 'Infinite scroll',
    description: 'Load more products as you scroll',
  },
];

export const DETAIL_MODE_OPTIONS: {
  value: ProductDetailDisplayMode;
  label: string;
  description: string;
}[] = [
  {
    value: 'page',
    label: 'Full page',
    description: 'Open product details on a dedicated page',
  },
  {
    value: 'drawer',
    label: 'Side drawer',
    description: 'Open details alongside the catalog',
  },
];

const VALID_VIEW_VALUES = new Set<ProductViewMode>(VIEW_OPTIONS.map((opt) => opt.value));
const VALID_DETAIL_MODE_VALUES = new Set<ProductDetailDisplayMode>(
  DETAIL_MODE_OPTIONS.map((opt) => opt.value)
);

export const PRODUCT_VIEW_STORAGE_KEY = 'shopsphere:products:view';
export const PRODUCT_DETAIL_MODE_STORAGE_KEY = 'shopsphere:products:detail-mode';

export const getStoredProductView = (): ProductViewMode => {
  try {
    const raw = window.localStorage.getItem(PRODUCT_VIEW_STORAGE_KEY) as ProductViewMode | null;
    if (raw && VALID_VIEW_VALUES.has(raw)) {
      return raw;
    }
  } catch {
    // Ignore storage errors (e.g. private mode / restricted storage)
  }
  return DEFAULT_VIEW;
};

export const setStoredProductView = (view: ProductViewMode): void => {
  try {
    window.localStorage.setItem(PRODUCT_VIEW_STORAGE_KEY, view);
  } catch {
    // Ignore storage errors
  }
};

export const getStoredProductDetailMode = (): ProductDetailDisplayMode => {
  try {
    const raw = window.localStorage.getItem(
      PRODUCT_DETAIL_MODE_STORAGE_KEY
    ) as ProductDetailDisplayMode | null;
    if (raw && VALID_DETAIL_MODE_VALUES.has(raw)) {
      return raw;
    }
  } catch {
    // Ignore storage errors (e.g. private mode / restricted storage)
  }
  return DEFAULT_DETAIL_MODE;
};

export const setStoredProductDetailMode = (mode: ProductDetailDisplayMode): void => {
  try {
    window.localStorage.setItem(PRODUCT_DETAIL_MODE_STORAGE_KEY, mode);
  } catch {
    // Ignore storage errors
  }
};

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

export const parseProductSearchParams = (searchParams: URLSearchParams): ProductUrlState => {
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
};

export const mapSortToApiParams = (
  sort: ProductSortOption
): Pick<IProductParams, 'sortBy' | 'order'> => {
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
};

export const buildProductApiParams = (state: ProductUrlState): IProductParams => {
  const sortParams = mapSortToApiParams(state.sort);
  return {
    limit: state.limit,
    page: state.page,
    search: state.q || undefined,
    category: state.q ? undefined : state.category || undefined,
    ...sortParams,
  };
};

export const formatCategoryLabel = (slug: string): string => {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
};  

export interface ProductNavigationState {
  from?: string;
  restoreScroll?: boolean;
}

export const PRODUCTS_BASE_PATH = '/products';

export const resolveProductsBackPath = (state: unknown): string => {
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
};

export const shouldRestoreProductsScroll = (state: unknown): boolean => {
  if (state && typeof state === 'object' && 'restoreScroll' in state) {
    return (state as ProductNavigationState).restoreScroll === true;
  }
  return false;
};
