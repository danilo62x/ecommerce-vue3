import { priceBounds } from '@/data/products'

export interface CatalogFilterState {
  category: string
  brands: string[]
  maxPrice: number
  minRating: number
}

export const defaultFilters: CatalogFilterState = {
  category: '',
  brands: [],
  maxPrice: priceBounds.max,
  minRating: 0,
}
