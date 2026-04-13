<template>
  <div v-if="singer" class="text-white">
    <!-- Header -->
    <div class="relative h-80 rounded-2xl overflow-hidden mb-10 shadow-2xl border border-gray-800">
      <img :src="singer.imageUrl" class="absolute inset-0 w-full h-full object-cover scale-105" />
      <div class="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/70 to-transparent"></div>
      
      <div class="absolute bottom-8 left-10">
        <h1 class="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 mb-2 drop-shadow-lg">
          {{ singer.name }}
        </h1>
        <p class="text-purple-400 font-bold tracking-[0.2em] uppercase text-sm drop-shadow">{{ singer.songs.length }} Tracks</p>
      </div>
      
      <button @click="playAll" class="absolute bottom-8 right-10 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:scale-110 transition-transform text-white group">
        <span class="text-2xl ml-1 group-hover:scale-110 transition-transform">▶</span>
      </button>
    </div>

    <!-- Song List -->
    <div class="px-2">
      <h3 class="text-3xl font-bold mb-6 border-b border-gray-800 pb-4 text-gray-100">Popular Tracks</h3>
      <div class="flex flex-col gap-2">
        <div 
          v-for="(song, index) in singer.songs" 
          :key="song.id" 
          class="flex items-center gap-6 p-4 rounded-xl hover:bg-white/5 transition-all duration-300 cursor-pointer group border border-transparent hover:border-gray-800"
          @click="playSong(song)"
        >
          <div class="w-8 text-center text-gray-500 font-bold text-lg group-hover:text-purple-400 transition-colors">
            {{ index + 1 }}
          </div>
          <img :src="song.coverUrl" class="w-14 h-14 rounded-lg object-cover shadow-md group-hover:shadow-purple-500/20 transition-all" />
          <div class="flex-1">
            <h4 class="font-bold text-lg text-gray-200 group-hover:text-white transition-colors">{{ song.title }}</h4>
            <p class="text-sm text-gray-500 mt-1">{{ singer.name }}</p>
          </div>
          <div class="opacity-0 group-hover:opacity-100 pr-4 text-purple-400 font-semibold tracking-wider transition-opacity flex items-center gap-2">
            <span class="text-xl">▶</span> Play
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="min-h-[50vh] flex items-center justify-center text-xl text-gray-500 font-medium">
    <div class="animate-pulse flex items-center gap-3">
      <div class="w-4 h-4 bg-purple-500 rounded-full"></div>
      Loading Profile...
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useMusicStore } from '../stores/musicStore'

const route = useRoute()
const music = useMusicStore()

const singer = ref(null)

// Mock Data
const mockSingers = {
  '1': { id: 1, name: 'A. R. Rahman', imageUrl: 'https://images.unsplash.com/photo-1516280440502-863a13b482fd?w=1000&auto=format&fit=crop', songs: [
    { id: 101, title: 'Nenje Yezhu', coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=200&auto=format&fit=crop', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
    { id: 102, title: 'Kun Faya Kun', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f462?w=200&auto=format&fit=crop', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
    { id: 103, title: 'Urvasi Urvasi', coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&auto=format&fit=crop', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3' }
  ]},
  '2': { id: 2, name: 'Anirudh Ravichander', imageUrl: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=1000&auto=format&fit=crop', songs: [
    { id: 1, title: 'Hukum - Thalaivar Alapparai', coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=200&auto=format&fit=crop', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
    { id: 3, title: 'Kavala', coverUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&auto=format&fit=crop', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
    { id: 5, title: 'Bloody Sweet', coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=200&auto=format&fit=crop', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
    { id: 6, title: 'Arabic Kuthu', coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&auto=format&fit=crop', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' }
  ]}
}

onMounted(() => {
  const sId = route.params.id
  singer.value = mockSingers[sId] || { 
    id: sId, 
    name: 'Unknown Singer', 
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1000&auto=format&fit=crop', 
    songs: [
      { id: 999, title: 'Random Hit Song', coverUrl: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f5f462?w=200&auto=format&fit=crop', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3'}
    ] 
  }
})

const playSong = (song) => {
  if (singer.value) {
    music.playSong(song, singer.value.songs)
  }
}

const playAll = () => {
  if (singer.value && singer.value.songs.length > 0) {
    music.playSong(singer.value.songs[0], singer.value.songs)
  }
}
</script>
