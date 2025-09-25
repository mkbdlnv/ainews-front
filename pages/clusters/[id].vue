<template>
  <div class="container mx-auto px-4 py-8">
    <div v-if="pendingCluster" class="text-center text-gray-400">Загрузка...</div>
    <div v-else-if="errorCluster" class="text-center text-red-400">Ошибка загрузки</div>
    <div v-else-if="cluster">
      <article
        class="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg overflow-hidden p-6"
      >
        <!-- Заголовок кластера -->
        <h1 class="text-3xl font-bold text-white mb-6">
          {{ cluster.theme || cluster.label || 'Без темы' }}
        </h1>

        <!-- Количество источников -->
        <div class="mb-6 text-sm text-gray-400">
          📰 {{ cluster.items.length }} источников
        </div>

        <!-- Список новостей -->
        <!-- Список новостей -->
<div class="space-y-6">
  <div
    v-for="news in newsList"
    :key="news.id"
    class="p-5 rounded-xl border border-cyan-400/30 
           bg-gradient-to-r from-cyan-500/5 to-blue-600/5 shadow-lg"
  >
    <!-- Заголовок -->
    <h2 class="text-xl font-semibold text-white mb-4">
      {{ getLocalizedTitle(news) }}
    </h2>

    <!-- AI Summary -->
    <div
      class="relative mb-4 rounded-xl border border-cyan-400/30 
             bg-gradient-to-r from-cyan-500/5 to-blue-600/5 p-4 shadow"
    >
      <div class="absolute -top-3 left-4">
        <span
          class="px-3 py-1 text-xs font-semibold rounded-full 
                 bg-gradient-to-r from-cyan-600 to-blue-700 text-white shadow-md"
        >
          🤖 AI Summary
        </span>
      </div>

      <p class="text-gray-200 leading-relaxed">
        {{ getLocalizedSummary(news) }}
      </p>
    </div>

    <!-- Ссылка -->
    <a
      :href="news.url"
      target="_blank"
      rel="noopener noreferrer"
      class="text-cyan-400 hover:text-white text-sm"
    >
      Читать в источнике →
    </a>
  </div>
</div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useAsyncData } from '#app'
import { formatNewsDate } from '~/utils/dateUtils'
import type { ClusterOut } from '~/types/cluster'
import type { News } from '~/types/news'

const route = useRoute()
const { locale } = useI18n()
const config = useRuntimeConfig()

// 1. Загружаем кластер
const { data: cluster, pending: pendingCluster, error: errorCluster } =
  await useAsyncData<ClusterOut>(
    `cluster-${route.params.id}`,
    () => $fetch(`${config.public.apiBase}/clusters/${route.params.id}`)
  )

// 2. Подгружаем новости по их ID (после загрузки кластера)
const newsList = ref<News[]>([])

watchEffect(async () => {
  if (cluster.value) {
    const ids = cluster.value.items.map(i => i.news_id)
    // параллельные запросы
    const results = await Promise.all(
      ids.map(id => $fetch<News>(`${config.public.apiBase}/news/${id}`))
    )
    newsList.value = results
  }
})

// 🔤 Локализация заголовков/summary
const getLocalizedTitle = (news: News) => {
  switch (locale.value) {
    case 'kk': return news.title_kz
    case 'en': return news.title_en
    default: return news.title_ru
  }
}
const getLocalizedSummary = (news: News) => {
  switch (locale.value) {
    case 'kk': return news.summary_kz
    case 'en': return news.summary_en
    default: return news.summary_ru
  }
}
</script>
