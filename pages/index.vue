<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Пока грузим -->
    <div v-if="pending">Загрузка...</div>
    <div v-else-if="error">Ошибка загрузки</div>
    <div v-else>
      <div class="grid gap-6 lg:grid-cols-3 mb-8">
        <!-- Hero новость -->
        <div class="lg:col-span-2" v-if="firstNews">
          <HeroNewsCard
            :id="firstNews.id"
            :title="getLocalizedTitle(firstNews)"
            :description="getLocalizedSummary(firstNews)"
            :image="tempImage"
            :date="formatNewsDate(firstNews.published_at)"
          />

        </div>

         <!-- Дайджест из кластеров -->
        <DigestCard :items="clusterList" />
      </div>

      <!-- Остальные новости -->
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <NewsCard
          v-for="(news, i) in newsList.slice(1)"
          :id="news.id"
          :key="news.id"
          :title="getLocalizedTitle(news)"
          :description="getLocalizedSummary(news)"
          :image="tempImage"
          :date="formatNewsDate(news.published_at)"
          :categories="news.categories?.map(c => c.name) ?? []"
        />
      </div>

      <div class="text-center mt-8" v-if="hasMore">
        <button 
          @click="loadMore"
          :disabled="loadingMore"
          class="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {{ loadingMore ? 'Загрузка...' : 'Загрузить ещё' }}
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import NewsCard from '~/components/NewsCard.vue'
import DigestCard from '~/components/DigestCard.vue'
import HeroNewsCard from '~/components/HeroNewsCard.vue'
import { useI18n } from 'vue-i18n'
import { formatNewsDate } from '~/utils/dateUtils'

import type { PaginatedNews, News } from '~/types/news'
import type { ClusterOut } from '~/types/cluster'  // создадим тип


const { locale } = useI18n()

// Базовый URL FastAPI
const config = useRuntimeConfig()


const currentPage = ref(1)
const allNews = ref<News[]>([])
const hasMore = ref(true)
const loadingMore = ref(false)


const { data: newsResponse, pending, error } = await useAsyncData<PaginatedNews>(
  'news',
  () => $fetch(`${config.public.apiBase}/news?page=1&per_page=10`)
)

const firstNews = computed(() => newsList.value[0] ?? null)

// computed список новостей
const newsList = computed<News[]>(() => allNews.value)

watchEffect(() => {
  if (newsResponse.value) {
    allNews.value = newsResponse.value.items
    hasMore.value = newsResponse.value.has_next
  }
})

const loadMore = async () => {
  if (!hasMore.value || loadingMore.value) return
  
  loadingMore.value = true
  try {
    const nextPage = currentPage.value + 1
    const response = await $fetch<PaginatedNews>(
      `${config.public.apiBase}/news?page=${nextPage}&per_page=10`
    )
    
    allNews.value.push(...response.items)
    currentPage.value = nextPage
    hasMore.value = response.has_next
  } catch (err) {
    console.error('Ошибка загрузки:', err)
  } finally {
    loadingMore.value = false
  }
}

// Заглушка для картинок (если в API нет изображений)
const tempImage =
  'https://thumbs.dreamstime.com/b/news-newspapers-folded-stacked-word-wooden-block-puzzle-dice-concept-newspaper-media-press-release-42301371.jpg'

// Функция для получения заголовка по локали
const getLocalizedTitle = (news: News) => {
  switch (locale.value) {
    case 'kk': return news.title_kz
    case 'en': return news.title_en
    default: return news.title_ru
  }
}

// Функция для получения описания по локали
const getLocalizedSummary = (news: News) => {
  switch (locale.value) {
    case 'kk': return news.summary_kz
    case 'en': return news.summary_en
    default: return news.summary_ru
  }
}


// 🔥 Подгружаем кластеры
const { data: clusters, pending: pendingClusters, error: errorClusters } = await useAsyncData<ClusterOut[]>(
  'clusters',
  () => $fetch(`${config.public.apiBase}/clusters?page=1&per_page=7`)
)

const clusterList = computed(() => clusters.value ?? [])
</script>
