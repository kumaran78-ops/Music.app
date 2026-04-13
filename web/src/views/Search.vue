<template>
  <div class="space-y-8">
    <!-- Search Bar -->
    <div class="relative">
      <div class="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
      </div>
      <input
        v-model="query"
        @input="onSearch"
        type="text"
        placeholder="Search songs, singers, movies..."
        class="w-full bg-gray-900/60 border border-gray-700 focus:border-purple-500 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-gray-500 outline-none transition-all text-lg"
      />
      <div v-if="query && !loading" class="absolute right-4 inset-y-0 flex items-center">
        <button @click="query = ''; results = []" class="text-gray-500 hover:text-white transition-colors">✕</button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="text-center py-10 text-gray-500">
      <div class="inline-block w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mb-3"></div>
      <p>Searching...</p>
    </div>

    <!-- Empty state before search -->
    <div v-else-if="!query" class="text-center py-20">
      <p class="text-6xl mb-4">🔍</p>
      <p class="text-xl font-bold text-white mb-2">Search your music</p>
      <p class="text-gray-500">Find songs by title, singer, movie or category</p>
    </div>

    <!-- No results -->
    <div v-else-if="results.length === 0" class="text-center py-20">
      <p class="text-5xl mb-4">😔</p>
      <p class="text-lg font-bold text-white mb-2">No results for "{{ query }}"</p>
      <p class="text-gray-500 text-sm">Try searching a different song or singer name</p>
    </div>

    <!-- Results -->
    <div v-else>
      <p class="text-gray-400 text-sm mb-4">{{ results.length }} result{{ results.length !== 1 ? 's' : '' }} for <span class="text-white font-semibold">"{{ query }}"</span></p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          v-for="song in results" :key="song.id"
          @click="play(song)"
          class="flex items-center gap-4 bg-gray-900/40 hover:bg-gray-800/60 border border-gray-800 hover:border-purple-700/50 rounded-xl p-3 cursor-pointer transition-all group"
        >
          <img
            :src="song.coverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100'"
            class="w-14 h-14 rounded-lg object-cover flex-none"
          />
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-white truncate group-hover:text-purple-300 transition-colors">{{ song.title }}</p>
            <p class="text-xs text-gray-400 truncate">
              {{ song.singer?.name }}
              <span v-if="song.movie" class="text-gray-600"> • {{ song.movie }}</span>
            </p>
            <span class="text-xs text-purple-600">{{ song.category?.name }}</span>
          </div>
          <div class="flex-none w-8 h-8 bg-purple-600/20 group-hover:bg-purple-600 rounded-full flex items-center justify-center transition-all">
            <svg class="w-3 h-3 text-white fill-current ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMusicStore } from '../stores/musicStore'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const music = useMusicStore()

const query = ref('')
const results = ref([])
const loading = ref(false)
let debounceTimer = null

const onSearch = () => {
  clearTimeout(debounceTimer)
  if (!query.value.trim()) {
    results.value = []
    return
  }
  loading.value = true
  debounceTimer = setTimeout(async () => {
    try {
      const res = await fetch(`${API}/api/music/songs/search?q=${encodeURIComponent(query.value)}`)
      results.value = await res.json()
    } catch (err) {
      console.error('Search failed:', err)
      results.value = []
    } finally {
      loading.value = false
    }
  }, 400)
}

const play = (song) => {
  music.playSong({
    id: song.id,
    title: song.title,
    singerName: song.singer?.name || '',
    coverUrl: song.coverUrl,
    audioUrl: song.audioUrl
  }, results.value.map(s => ({
    id: s.id,
    title: s.title,
    singerName: s.singer?.name || '',
    coverUrl: s.coverUrl,
    audioUrl: s.audioUrl
  })))
}
</script>
