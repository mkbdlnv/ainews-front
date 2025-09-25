// types/cluster.ts
export interface ClusterItemOut {
  id: number
  news_id: number
}

export interface ClusterOut {
  cluster_id: number
  created_at: string
  label?: string
  theme?: string
  items: ClusterItemOut[]
}
