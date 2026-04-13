<template>
  <div class="h-24 bg-gray-900 border-t border-gray-800 flex items-center justify-between px-6 z-50">
    <div class="flex items-center gap-4 w-1/4">
      <img :src="music.currentSong?.coverUrl || 'https://via.placeholder.com/60'" class="w-14 h-14 rounded-md shadow-lg" />
      <div>
        <h4 class="font-bold text-sm">{{ music.currentSong?.title || 'Unknown Song' }}</h4>
        <p class="text-xs text-gray-400">{{ music.currentSong?.singer?.name || 'Unknown Singer' }}</p>
      </div>
    </div>
    
    <div class="flex flex-col items-center gap-2 w-2/4">
      <div class="flex items-center gap-6">
        <button class="text-gray-400 hover:text-white hover:scale-110 transition-all p-2 hover:bg-gray-800 rounded-full">
          <SkipBack class="w-5 h-5" />
        </button>
        <button @click="togglePlay" class="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 text-white flex items-center justify-center hover:scale-110 shadow-[0_0_15px_rgba(168,85,247,0.5)] transition-all">
          <Pause v-if="music.isPlaying" class="w-6 h-6" fill="currentColor" />
          <Play v-else class="w-6 h-6 ml-1" fill="currentColor" />
        </button>
        <button @click="music.nextSong" class="text-gray-400 hover:text-white hover:scale-110 transition-all p-2 hover:bg-gray-800 rounded-full">
          <SkipForward class="w-5 h-5" />
        </button>
      </div>
      <div class="w-full max-w-md flex items-center gap-3 text-xs text-gray-400">
        <span>{{ formatTime(music.progress) }}</span>
        <div class="h-1 flex-1 bg-gray-700 rounded-full overflow-hidden cursor-pointer" @click="seek">
          <div class="h-full bg-purple-500 rounded-full pointer-events-none" :style="{ width: (music.progress / music.duration) * 100 + '%' }"></div>
        </div>
        <span>{{ formatTime(music.duration) }}</span>
      </div>
    </div>

    <div class="w-1/4 flex justify-end items-center gap-4 pr-6">
      <Volume2 class="text-gray-400 w-5 h-5" />
      <div class="w-24 h-1 bg-gray-700 rounded-full cursor-pointer overflow-hidden">
        <div class="h-full bg-gray-300 w-full hover:bg-purple-500"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useMusicStore } from '../stores/musicStore'
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-vue-next'

const music = useMusicStore()

const togglePlay = () => {
  if (music.isPlaying) music.pause()
  else music.resume()
}

const formatTime = (secs) => {
  if (!secs) return '0:00'
  const m = Math.floor(secs / 60)
  const s = Math.floor(secs % 60)
  return `${m}:${s < 10 ? '0' : ''}${s}`
}

const seek = (e) => {
  if(music.player && music.duration) {
    const rect = e.currentTarget.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    music.player.seek(percent * music.duration)
  }
}
</script>
