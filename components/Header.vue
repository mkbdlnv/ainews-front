<!-- components/Header.vue -->
<template>
  <header class="sticky top-0 z-50 bg-gradient-to-r from-gray-900 via-blue-950 to-black text-white border-b border-white/10">
    <div class="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
      <!-- Лого -->
      <div class="flex items-center gap-2">
        <span class="text-2xl font-extrabold tracking-wider">
          AI<span class="text-cyan-400">NEWS</span>
        </span>
      </div>

      <!-- Навигация (desktop) -->
      <nav class="hidden md:flex gap-8 font-medium">
        <NuxtLink to="/" class="hover:text-cyan-400 transition-colors">
          {{ t('home') }}
        </NuxtLink>        
        <a href="#" class="hover:text-cyan-400 transition-colors">{{t('contact')}}</a>
        <a href="#" class="hover:text-cyan-400 transition-colors">{{t('login')}}</a>
        <LanguageSwitcher />
      </nav>

      <!-- Бургер (mobile) -->
      <button @click="isOpen = !isOpen" class="md:hidden focus:outline-none text-cyan-400">
        <svg v-if="!isOpen" xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none"
             viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none"
             viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>

    <!-- Мобильное меню -->
    <transition name="slide-fade">
      <div v-if="isOpen" class="md:hidden bg-gradient-to-b from-gray-900 via-blue-950 to-black px-6 pb-4 space-y-3 text-lg font-medium">
        <NuxtLink to="/" class="block hover:text-cyan-400">
          {{ t('home') }}
        </NuxtLink>
        <a href="#" class="block hover:text-cyan-400">Контакты</a>
        <a href="#" class="block hover:text-cyan-400">Войти</a>
        <LanguageSwitcher />
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import LanguageSwitcher from '~/components/LanguageSwitcher.vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()


const isOpen = ref(false)

const locales = ['ru', 'kz', 'en']
const currentLocale = ref('ru')
function changeLocale(l: string) {
  currentLocale.value = l
  // тут можно добавить логику смены языка (vue-i18n или router push)
}
</script>

<style>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
