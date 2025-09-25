<!-- components/HeroNewsCard.vue -->
<template>
  <NuxtLink
    :to="localePath(`/news/${id}`)"
    class="block min-h-[600px] rounded-2xl overflow-hidden shadow-xl 
           bg-white/5 backdrop-blur-md border border-white/10 
           hover:border-cyan-400/50 transition cursor-pointer flex flex-col"
  >
    <!-- Фото -->
    <div class="h-96 w-full overflow-hidden">
      <img
        :src="image"
        :alt="title"
        class="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
      />
    </div>

    <!-- Текстовый блок -->
    <div class="p-6 space-y-3">
      <span class="text-sm text-gray-400">{{ date }}</span>
      <h2 class="text-2xl font-extrabold leading-snug text-white group-hover:text-cyan-400 transition-colors">
        {{ title }}
      </h2>
      <p class="text-gray-300 line-clamp-4">
        {{ description }}
      </p>
      <span class="inline-block mt-2 text-cyan-400 font-medium group-hover:underline">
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
  description: String
})
</script>
