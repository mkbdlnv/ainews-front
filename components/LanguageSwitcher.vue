<template>
  <div>
    <!-- Desktop -->
    <div class="hidden md:block relative inline-block text-left">
      <button
        @click="isOpen = !isOpen"
        class="flex items-center gap-1 text-white font-medium hover:text-cyan-400 transition-colors focus:outline-none"
      >
        <span>{{ currentLabel }}</span>
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 9l-7 7-7-7"/>
        </svg>
      </button>

      <!-- Выпадающий список -->
      <div
        v-if="isOpen"
        class="absolute mt-2 w-40 bg-gray-900 text-white rounded-md shadow-lg ring-1 ring-black/5 z-10"
      >
        <ul class="py-1">
          <li
            v-for="l in locales"
            :key="l.value"
            @click="selectLanguage(l.value)"
            class="px-3 py-2 cursor-pointer hover:bg-gray-700 flex items-center gap-2"
          >
            <span>{{ l.label }}</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Mobile -->
    <div class="md:hidden pt-3 border-t border-gray-700">
      <label class="block text-sm text-gray-400 mb-1">Язык</label>
      <select
        v-model="locale"
        @change="changeLocale(locale as LocaleValue)"
        class="w-full bg-gray-800 text-white px-3 py-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
      >
        <option v-for="l in locales" :key="l.value" :value="l.value">
          {{ l.label }}
        </option>
      </select>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSwitchLocalePath } from '#i18n'

// подключаем i18n
const { locale, setLocale } = useI18n()
const switchLocalePath = useSwitchLocalePath()

// Тип для локали
type LocaleValue = 'ru' | 'kk' | 'en'

interface LocaleOption {
  value: LocaleValue
  label: string
}

const locales: LocaleOption[] = [
  { value: 'ru', label: 'Русский' },
  { value: 'kk', label: 'Қазақша' },
  { value: 'en', label: 'English' }
]

const isOpen = ref(false)

// Решение 1: Использовать await и setLocale
async function selectLanguage(val: LocaleValue) {
  isOpen.value = false
  await setLocale(val)
  await navigateTo(switchLocalePath(val))
}

async function changeLocale(val: LocaleValue) {
  await setLocale(val)
  await navigateTo(switchLocalePath(val))
}

// показываем label активного языка
const currentLabel = computed(() => {
  const found = locales.find(l => l.value === locale.value as LocaleValue)
  return found ? found.label : '...'
})
</script>