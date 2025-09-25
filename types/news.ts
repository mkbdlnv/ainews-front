// types/news.ts

export interface Category {
  id: number
  name: string
}

export interface News {
  id: number
  title_ru?: string
  title_kz?: string
  title_en?: string
  summary_ru?: string
  summary_kz?: string
  summary_en?: string
  published_at?: string
  url?: string
  categories?: Category[]  
}

export interface PaginatedNews {
  page: number
  per_page: number
  total: number
  items: News[]
  has_next: boolean
}
