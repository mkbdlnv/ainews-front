<!-- layouts/default.vue -->
<template>
  <div class="bg-gradient-to-br from-gray-900 via-blue-950 to-black text-white min-h-screen flex flex-col">
    <!-- Header -->
    <Header />

    <!-- Content -->
    <main class="flex-1">
      <div class="max-w-7xl mx-auto px-4 py-10">
        <slot />
      </div>
    </main>

    <!-- Footer -->
    <footer class="relative mt-10">
      <!-- подсветка -->
      <div class="absolute inset-x-0 -top-6 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 blur-xl opacity-60"></div>

      <div class="backdrop-blur-md bg-white/5 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-gray-400 text-sm">© 2025 <span class="font-bold text-yellow-400">AINEWS</span>. Все права защищены.</p>

          <nav class="flex gap-6 text-sm">
            <a href="#" class="hover:text-yellow-400 transition">О проекте</a>
            <a href="#" class="hover:text-yellow-400 transition">Редакция</a>
            <a href="#" class="hover:text-yellow-400 transition">FAQ</a>
          </nav>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import Header from '~/components/Header.vue'
</script>
