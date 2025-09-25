<template>
  <aside
    class="rounded-2xl overflow-hidden bg-white/5 backdrop-blur-md 
           border border-white/10 shadow-lg flex flex-col p-6">
    
    <!-- Заголовок -->
    <h2 class="text-xl font-bold text-white mb-4">
      🔥 Наиболее обсуждаемое
    </h2>

    <!-- Список тем -->
    <ul class="space-y-3">
  <li
    v-for="cluster in items"
    :key="cluster.cluster_id"
    class="p-3 bg-white/5 rounded-lg hover:bg-white/10 transition cursor-pointer"
  >
    <NuxtLink :to="`/clusters/${cluster.cluster_id}`" class="block">
      <span class="text-gray-100 font-medium">
        {{ cluster.theme || cluster.label || 'Без темы' }}
      </span>
      <div class="text-xs text-gray-400 mt-1">
        {{ cluster.items.length }} источников
      </div>
    </NuxtLink>
  </li>
</ul>


    <!-- Ссылка на все -->
    <a href="#"
       class="mt-6 text-cyan-400 font-medium hover:text-white transition self-end">
      Смотреть все →
    </a>
  </aside>
</template>

<script setup lang="ts">
import type { ClusterOut } from '~/types/cluster'

defineProps<{
  items: ClusterOut[]
}>()
</script>
