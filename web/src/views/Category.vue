<template>
  <div class="space-y-8 animate-fade-in relative z-10 pb-24">
    
    <!-- Category Hero Header -->
    <div class="relative w-full h-64 rounded-3xl overflow-hidden shadow-2xl flex items-end p-8 bg-gradient-to-r from-purple-900 to-indigo-900 mt-2">
      <div class="absolute inset-0 bg-black/30 backdrop-blur-sm z-0"></div>
      <div class="relative z-10">
        <p class="text-sm font-bold tracking-widest text-purple-300 uppercase mb-2">Playlist Category</p>
        <h1 class="text-5xl md:text-6xl font-extrabold text-white drop-shadow-xl">{{ categoryName }}</h1>
        <p class="text-gray-300 mt-4 font-medium text-lg">Curated top songs and hits from {{ categoryName }}</p>
      </div>

      <div class="absolute right-8 bottom-8 z-10 flex gap-4">
        <button class="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(34,197,94,0.5)] hover:scale-110 transition-transform">
          <div class="w-10 h-10 bg-gradient-to-b from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,0.4),0_4px_6px_rgba(0,0,0,0.3)] pointer-events-none">
             <svg class="w-5 h-5 text-white fill-current ml-0.5 drop-shadow" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </button>
      </div>
    </div>

    <!-- Category Tracks List (Reusing Backend Songs) -->
    <div class="mt-8">
      <h3 class="text-2xl font-bold mb-6 text-gray-100">Popular in {{ categoryName }}</h3>
      
      <div v-if="categorySongs.length === 0" class="text-center text-gray-500 py-10">
         <div class="animate-spin inline-block w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full mb-4"></div>
         <p>Loading tracks...</p>
      </div>

      <div class="flex flex-col gap-3">
        <div v-for="(song, index) in categorySongs" :key="song.id" @click="playCategorySong(song)" class="flex items-center justify-between p-4 bg-gray-900/40 hover:bg-gray-800 rounded-2xl group transition-all border border-gray-800 hover:border-gray-600 cursor-pointer shadow-md">
          <div class="flex items-center gap-4">
            <span class="text-xl font-bold text-gray-500 w-6 text-center group-hover:text-purple-400">{{ index + 1 }}</span>
            <div class="relative w-14 h-14 rounded-lg overflow-hidden shadow-lg">
              <img :src="song.coverUrl" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                 <span class="text-white">▶</span>
              </div>
            </div>
            <div>
              <h4 class="font-bold text-lg text-white group-hover:text-purple-400 transition-colors">{{ song.title }}</h4>
              <p class="text-sm text-gray-400">{{ song.singer }}</p>
            </div>
          </div>
          <div class="flex items-center gap-6 pr-4">
            <span class="text-sm text-gray-500 font-medium">3:24</span>
            <span class="text-gray-500 group-hover:text-white transition-colors text-xl">♡</span>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import { useMusicStore } from '../stores/musicStore'

const route = useRoute()
const music = useMusicStore()

const categoryName = ref(route.params.name || 'Category')
const categorySongs = ref([])

onMounted(async () => {
  try {
    const response = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/songs`)
    categorySongs.value = response.data.map(song => ({
      id: song.id,
      title: song.title,
      singer: song.artist,
      coverUrl: song.cover.startsWith('http') ? song.cover : `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}${song.cover}`,
      audioUrl: song.file.startsWith('http') ? song.file : `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}${song.file}`
    }))
  } catch (err) {
    console.error('Failed to load category songs:', err)
  }
})

const playCategorySong = (song) => {
  music.playSong(song, categorySongs.value)
}
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.4s ease-out forwards;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
