<template>
  <div class="space-y-12">
    <!-- Header -->
    <header class="flex justify-between items-center bg-gray-900/50 p-6 rounded-2xl backdrop-blur-md border border-gray-800 shadow-xl">
      <h2 class="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600 drop-shadow-sm">
        Welcome Back, {{ auth.user?.name || 'Music Lover' }}
      </h2>
      <button @click="handleLogout" class="text-sm font-semibold text-gray-400 border border-gray-600 px-5 py-2.5 rounded-full hover:bg-gray-800 hover:text-white hover:border-gray-400 transition-all shadow-md">
        Logout
      </button>
    </header>

    <!-- New Songs Section -->
    <section v-if="newSongs.length">
      <h3 class="text-2xl font-bold mb-6 ml-2 text-gray-100 flex items-center gap-2">
        <span class="text-purple-500">🔥</span> New Releases
      </h3>
      <div class="flex gap-6 overflow-x-auto pb-6 snap-x no-scrollbar">
        <div v-for="song in newSongs" :key="song.id" class="snap-start flex-none w-48 group cursor-pointer" @click="play(song, newSongs)">
          <div class="relative w-48 h-48 mb-4 overflow-hidden rounded-2xl shadow-xl border border-gray-800">
            <img :src="song.coverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300'" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
            <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
              <div class="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.5)]">
                <svg class="w-6 h-6 text-white fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
            </div>
          </div>
          <h4 class="font-bold text-white text-sm truncate group-hover:text-purple-400 transition-colors">{{ song.title }}</h4>
          <p class="text-xs text-gray-400 truncate mt-0.5">{{ song.singerName }}</p>
          <p v-if="song.movie" class="text-xs text-gray-600 truncate">{{ song.movie }}</p>
        </div>
      </div>
    </section>
    <section v-else-if="!loading">
      <div class="bg-gray-900/40 rounded-2xl border border-gray-800 p-10 text-center">
        <p class="text-4xl mb-4">🎵</p>
        <p class="text-gray-400 text-lg font-medium">No songs yet!</p>
        <p class="text-gray-600 text-sm mt-2">Go to <strong class="text-purple-400">Admin → 🤖 AI Import</strong> and type a singer name to auto-import songs.</p>
      </div>
    </section>

    <!-- All Songs Section -->
    <section v-if="allSongs.length">
      <h3 class="text-2xl font-bold mb-6 ml-2 text-gray-100 flex items-center gap-2">
        <span class="text-purple-500">🎶</span> All Songs
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div v-for="song in allSongs" :key="song.id" @click="play(song, allSongs)"
          class="flex items-center gap-4 bg-gray-900/40 hover:bg-gray-800/60 border border-gray-800 hover:border-purple-700/50 rounded-xl p-3 cursor-pointer transition-all group">
          <img :src="song.coverUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=100'" class="w-14 h-14 rounded-lg object-cover flex-none" />
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-white truncate group-hover:text-purple-300 transition-colors">{{ song.title }}</p>
            <p class="text-xs text-gray-400 truncate">{{ song.singerName }} <span v-if="song.movie" class="text-gray-600">• {{ song.movie }}</span></p>
            <p class="text-xs text-purple-600">{{ song.categoryName }}</p>
          </div>
          <div class="flex-none w-8 h-8 bg-purple-600/20 group-hover:bg-purple-600 rounded-full flex items-center justify-center transition-all">
            <svg class="w-3 h-3 text-white fill-current ml-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section v-if="categories.length">
      <h3 class="text-2xl font-bold mb-6 ml-2 text-gray-100 flex items-center gap-2">
        <span class="text-purple-500">📂</span> Browse Categories
      </h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div v-for="cat in categories" :key="cat.id" @click="$router.push(`/category/${cat.name}`)"
          class="relative group h-32 rounded-2xl overflow-hidden shadow-lg cursor-pointer transform hover:-translate-y-1 transition-all duration-300">
          <div class="absolute inset-0 bg-gradient-to-br opacity-90" :class="catColor(cat.name)"></div>
          <div class="absolute inset-0 flex items-center justify-center">
            <span class="text-xl font-bold text-white tracking-wide text-center px-4">{{ cat.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Trending Singers Section -->
    <section v-if="singers.length">
      <h3 class="text-2xl font-bold mb-6 ml-2 text-gray-100 flex items-center gap-2">
        <span class="text-purple-500">🎤</span> Trending Singers
      </h3>
      <div class="flex gap-8 overflow-x-auto pb-8 snap-x no-scrollbar">
        <div v-for="singer in singers" :key="singer.id" class="snap-start flex-none w-44 text-center cursor-pointer group" @click="$router.push(`/singer/${singer.id}`)">
          <div class="w-44 h-44 mb-4 rounded-full overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] mx-auto bg-gray-800 flex items-center justify-center">
            <img v-if="singer.imageUrl" :src="singer.imageUrl" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <span v-else class="text-5xl">🎤</span>
          </div>
          <h4 class="font-bold text-gray-100 text-base group-hover:text-purple-400 transition-colors">{{ singer.name }}</h4>
          <p class="text-xs text-gray-500 mt-1">{{ singer.songCount }} songs</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { useMusicStore } from '../stores/musicStore'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const auth = useAuthStore()
const music = useMusicStore()
const router = useRouter()

const newSongs = ref([])
const allSongs = ref([])
const categories = ref([])
const singers = ref([])
const loading = ref(true)

const toSong = (s) => ({
  id: s.id,
  title: s.title,
  singerName: s.singer?.name || '—',
  categoryName: s.category?.name || '—',
  movie: s.movie || null,
  coverUrl: s.coverUrl,
  audioUrl: s.audioUrl
})

const catColor = (name) => {
  const n = (name || '').toLowerCase()
  if (n.includes('tamil')) return 'from-pink-500 to-rose-600'
  if (n.includes('telugu')) return 'from-blue-500 to-indigo-600'
  if (n.includes('hindi')) return 'from-orange-400 to-red-500'
  if (n.includes('malayalam')) return 'from-emerald-400 to-teal-600'
  if (n.includes('kannada')) return 'from-yellow-400 to-orange-500'
  if (n.includes('melody')) return 'from-cyan-400 to-blue-500'
  if (n.includes('dance') || n.includes('kuthu')) return 'from-yellow-400 to-red-500'
  return 'from-purple-500 to-fuchsia-600'
}

onMounted(async () => {
  try {
    const [songsRes, catsRes, singersRes] = await Promise.all([
      fetch(`${API}/api/music/songs/all`),
      fetch(`${API}/api/music/categories`),
      fetch(`${API}/api/music/singers`)
    ])
    const songsData = await songsRes.json()
    const catsData = await catsRes.json()
    const singersData = await singersRes.json()

    // Map songs
    const mapped = songsData.map(toSong)
    newSongs.value = mapped.slice(0, 20)   // Latest 20 for horizontal scroll
    allSongs.value = mapped

    // Categories from DB
    categories.value = catsData

    // Singers with song counts
    singers.value = singersData.map(s => ({
      ...s,
      songCount: songsData.filter(song => song.singerId === s.id).length
    }))
  } catch (err) {
    console.error('Failed to load home data:', err)
  } finally {
    loading.value = false
  }
})

const play = (song, queue) => {
  music.playSong(song, queue)
}

const handleLogout = () => {
  auth.logout()
  music.pause()
  router.push('/login')
}
</script>

<style>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
