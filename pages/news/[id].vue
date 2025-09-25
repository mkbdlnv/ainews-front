<!-- pages/news/[id].vue -->
<template>
  <div class="container mx-auto px-4 py-8">
    <div v-if="pending" class="text-center text-gray-400">Загрузка...</div>
    <div v-else-if="error" class="text-center text-red-400">Ошибка загрузки</div>
    <div v-else-if="news">
      <article
        class="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg overflow-hidden p-6"
      >
        <!-- Картинка -->
        <div class="relative h-72 mb-6 rounded-xl overflow-hidden">
          <img
            :src="tempImage"
            :alt="getLocalizedTitle(news)"
            class="w-full h-full object-cover"
          />
          <span
            class="absolute bottom-2 left-2 bg-gradient-to-r from-blue-600 to-indigo-600 
                   text-white text-xs px-3 py-1 rounded-full shadow-lg"
          >
            {{ formatNewsDate(news.published_at) }}
          </span>
        </div>

        <!-- Категории -->
        <div class="flex flex-wrap gap-2 mb-4">
          <span
            v-for="(cat, i) in news.categories ?? []"
            :key="i"
            class="text-xs px-2.5 py-1 rounded-full font-medium
                   bg-gradient-to-r from-cyan-500/20 to-blue-600/20 
                   text-cyan-300 border border-cyan-400/30 shadow-sm"
          >
            {{ cat.name }}
          </span>
        </div>

        <!-- Заголовок -->
        <h1 class="text-3xl font-bold text-white mb-4">
          {{ getLocalizedTitle(news) }}
        </h1>

        <!-- Краткое описание с AI Summary -->
<div
  class="relative mb-8 rounded-xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/5 to-blue-600/5 p-5 shadow-lg"
>
  <div class="absolute -top-3 left-4">
    <span
      class="px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-cyan-600 to-blue-700 text-white shadow-md"
    >
      🤖 AI Summary
    </span>
  </div>

  <p class="text-gray-200 text-lg leading-relaxed">
    {{ getLocalizedSummary(news) }}
  </p>
</div>

        <!-- Основной текст -->
        <div class="prose prose-invert max-w-none">
            тут будет контент
          <!-- <p v-html="getLocalizedContent(news)" /> -->
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { formatNewsDate } from '~/utils/dateUtils'
import type { News } from '~/types/news'

const route = useRoute()
const { locale } = useI18n()
const config = useRuntimeConfig()

const { data: news, pending, error } = await useAsyncData<News>(
  `news-${route.params.id}`,
  () => $fetch(`${config.public.apiBase}/news/${route.params.id}`)
)

// Заглушка для картинок
const tempImage =
  'https://thumbs.dreamstime.com/b/news-newspapers-folded-stacked-word-wooden-block-puzzle-dice-concept-newspaper-media-press-release-42301371.jpg'

// Локализация заголовка
const getLocalizedTitle = (news: News) => {
  switch (locale.value) {
    case 'kk':
      return news.title_kz
    case 'en':
      return news.title_en
    default:
      return news.title_ru
  }
}

// Локализация описания
const getLocalizedSummary = (news: News) => {
  switch (locale.value) {
    case 'kk':
      return news.summary_kz
    case 'en':
      return news.summary_en
    default:
      return news.summary_ru
  }
}

// // Локализация основного текста
// const getLocalizedContent = (news: News) => {
//   switch (locale.value) {
//     case 'kk':
//       return news.content_kz
//     case 'en':
//       return news.content_en
//     default:
//       return news.content_ru
//   }
// }
</script>

<style>
.prose-invert {
  --tw-prose-body: #d1d5db;
  --tw-prose-headings: #fff;
  --tw-prose-links: #60a5fa;
  --tw-prose-bold: #fff;
}
</style>
