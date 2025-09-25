<template>
  <NuxtLink
    :to="localePath(`/news/${id}`)"
    class="group block relative rounded-2xl overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 
           shadow-lg hover:shadow-2xl hover:border-blue-500/50 transition-all duration-500 cursor-pointer"
  >
    <!-- Картинка -->
    <div class="relative h-48 overflow-hidden">
      <img
        :src="image"
        :alt="title"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <!-- Дата -->
      <span
        class="absolute bottom-2 left-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white 
               text-xs px-3 py-1 rounded-full shadow-lg">
        {{ date }}
      </span>
    </div>

    <!-- Контент -->
    <div class="p-5 space-y-3">
      <!-- Категории -->
      <div class="flex flex-wrap gap-2">
        <span
          v-for="(cat, i) in categories"
          :key="i"
          class="text-xs px-2.5 py-1 rounded-full font-medium
                 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 
                 text-cyan-300 border border-cyan-400/30 shadow-sm">
          {{ cat }}
        </span>
      </div>

      <h2
        class="text-lg font-bold text-white line-clamp-2 group-hover:text-cyan-400 transition-colors">
        {{ title }}
      </h2>
      <p class="text-gray-300 text-sm line-clamp-3">
        {{ description }}
      </p>

      <span
        class="inline-block text-sm font-medium text-blue-400 group-hover:text-yellow-400 transition-colors"
      >
        Читать далее →
      </span>
    </div>
  </NuxtLink>
</template>

<script setup>
import { useLocalePath } from '#i18n'

const localePath = useLocalePath()

defineProps({
  id: [String, Number],
  title: String,
  image: String,
  date: String,
  description: String,
  categories: {
    type: Array,
    default: () => []
  }
})
</script>
