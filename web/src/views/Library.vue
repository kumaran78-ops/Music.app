<template>
  <div class="space-y-12 pb-24 animate-fade-in relative z-10">
    <div class="flex items-center justify-between mb-8">
      <h2 class="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 drop-shadow-sm flex items-center gap-4">
        <span class="text-4xl">📚</span> Your Library
      </h2>
      <button class="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-2.5 px-6 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:scale-105 transition-transform flex items-center gap-2">
        <span class="text-xl">+</span> New Playlist
      </button>
    </div>

    <!-- Liked Songs Banner -->
    <div class="relative w-full h-56 rounded-3xl overflow-hidden shadow-2xl cursor-pointer group flex items-end p-8 bg-gradient-to-br from-indigo-900 via-purple-900 to-black hover:from-purple-800 transition-colors">
      <div class="absolute right-0 top-0 bottom-0 w-1/2 opacity-30 bg-[url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800')] bg-cover bg-center mask-image"></div>
      <div class="relative z-10 w-full flex items-end justify-between">
        <div>
          <h3 class="text-white text-5xl font-black mb-2 drop-shadow-lg leading-tight">Liked Songs</h3>
          <p class="text-gray-300 font-medium text-lg">1,248 songs</p>
        </div>
        <div class="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.5)] transform translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <div class="w-10 h-10 bg-gradient-to-b from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,0.4),0_4px_6px_rgba(0,0,0,0.3)] pointer-events-none">
             <svg class="w-5 h-5 text-white fill-current ml-0.5 drop-shadow" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Spotify Top Tracks -->
    <div v-if="topTracks.length > 0">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-2xl font-bold text-gray-100 flex items-center gap-2">
          <span class="text-green-500">🌟</span> Your Top Tracks (Spotify)
        </h3>
        <button @click="exportToSpotify" :disabled="isExporting" class="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded-full text-sm shadow-[0_0_15px_rgba(22,163,74,0.4)] hover:scale-105 transition-all disabled:opacity-50">
          {{ isExporting ? 'Exporting...' : 'Export to Spotify' }}
        </button>
      </div>
      <div class="flex flex-col gap-3">
        <div v-for="(track, index) in topTracks" :key="track.id" class="flex items-center justify-between p-4 bg-gray-900/40 hover:bg-gray-800 rounded-2xl group transition-all border border-gray-800 hover:border-gray-600 cursor-pointer" @click="playTopTrack(track)">
          <div class="flex items-center gap-4">
            <span class="text-xl font-bold text-gray-500 w-6 text-center group-hover:text-green-400 transition-colors">{{ index + 1 }}</span>
            <div class="relative w-14 h-14 rounded-md overflow-hidden shadow-lg">
              <img :src="track.coverUrl" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                 <span class="text-white text-sm">▶</span>
              </div>
            </div>
            <div>
              <h4 class="font-bold text-lg text-white group-hover:text-green-400 transition-colors">{{ track.title }}</h4>
              <p class="text-sm text-gray-400">{{ track.singer }}</p>
            </div>
          </div>
          <div class="text-gray-500 group-hover:text-pink-500 transition-colors">
            ♥️
          </div>
        </div>
      </div>
    </div>

    <!-- My Playlists Grid -->
    <div>
      <h3 class="text-2xl font-bold mb-6 text-gray-100 flex items-center gap-2">
        <span class="text-pink-500">🎧</span> Your Playlists
      </h3>
      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        <div v-for="playlist in playlists" :key="playlist.id" class="group bg-gray-900/40 p-5 rounded-2xl hover:bg-gray-800 transition-colors cursor-pointer border border-gray-800 hover:border-gray-600">
          <div class="relative w-full aspect-square mb-4 rounded-xl overflow-hidden shadow-lg">
            <img :src="playlist.cover" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 backdrop-blur-sm">
              <div class="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.5)] transform scale-90 group-hover:scale-100 transition-transform">
                <div class="w-9 h-9 bg-gradient-to-b from-blue-400 to-blue-600 rounded-[10px] flex items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,0.4),0_3px_5px_rgba(0,0,0,0.3)] pointer-events-none">
                  <svg class="w-4 h-4 text-white fill-current ml-0.5 drop-shadow" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>
            </div>
          </div>
          <h4 class="text-white font-bold truncate group-hover:text-purple-400 transition-colors">{{ playlist.name }}</h4>
          <p class="text-sm text-gray-500 truncate mt-1">By {{ playlist.author }}</p>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useMusicStore } from '../stores/musicStore'

const music = useMusicStore()

const topTracks = ref([])
const isExporting = ref(false)

// User's provided Spotify Token
const token = ref('BQCGgErIrbkCNKJ7mlSSgcM1-7rPYPoVjz-YUhQDK3oTb-AZIkCr8xvRWzYZldsRelnh9d7eps3O33XFywpehycu6W4YierGVzj5wO0jUZM0yW-3L4Aeiv3NbP_Ybs2tco8xQTDFmeeVerZPlfKI-PJyjlbZ-AnGejgFoAK3_k8lC0edvu9oa5NoV4upD6YyRH-pIAV69Paj2f-NMD3eRwmA6_vXRi-wkslVNQDlVeLC8kBujAUvh1VbkuFRVaQP7_GIbJw5pEm2bydj2KxDzKY2FMlHLYHTjFZzFYK2J3Gc7NgUxy7_OinqGXuIhSCkBbSG')

const fetchTopTracks = async () => {
  if (!token.value) return
  try {
    const res = await axios.get('https://api.spotify.com/v1/me/top/tracks?time_range=long_term&limit=5', {
      headers: { Authorization: `Bearer ${token.value}` }
    })
    
    topTracks.value = res.data.items.map(t => ({
      id: t.id,
      uri: t.uri,
      title: t.name,
      singer: t.artists.map(a => a.name).join(', '),
      coverUrl: t.album.images.length > 0 ? t.album.images[0].url : 'https://via.placeholder.com/150',
      audioUrl: t.preview_url
    }))
  } catch (err) {
    console.error('Failed to get Top Tracks:', err)
  }
}

const exportToSpotify = async () => {
  if (topTracks.value.length === 0) return
  isExporting.value = true
  try {
    // 1. Get User ID
    const userRes = await axios.get('https://api.spotify.com/v1/me', {
      headers: { Authorization: `Bearer ${token.value}` }
    })
    const user_id = userRes.data.id

    // 2. Create new Playlist
    const playlistRes = await axios.post(`https://api.spotify.com/v1/users/${user_id}/playlists`, {
      name: "TamilBeats Top Tracks",
      description: "My favorite tracks exported directly from TamilBeats application!",
      public: false
    }, {
      headers: { Authorization: `Bearer ${token.value}`, 'Content-Type': 'application/json' }
    })
    const playlist_id = playlistRes.data.id

    // 3. Add tracks to playlist
    const trackUris = topTracks.value.map(t => t.uri).join(',')
    await axios.post(`https://api.spotify.com/v1/playlists/${playlist_id}/tracks?uris=${trackUris}`, {}, {
      headers: { Authorization: `Bearer ${token.value}` }
    })

    alert(`Successfully created Spotify Playlist: ${playlistRes.data.name}! Go check your Spotify app!`)
  } catch (error) {
    console.error('Export failed:', error)
    alert('Failed to export to Spotify. Your token might be expired!')
  } finally {
    isExporting.value = false
  }
}

onMounted(() => {
  fetchTopTracks()
})

const playTopTrack = (track) => {
  if (track.audioUrl) {
    music.playSong(track, topTracks.value)
  } else {
    alert('No 30-second preview available for this track.')
  }
}


const playlists = ref([
  { id: 1, name: 'Late Night Drives', author: 'You', cover: 'https://images.unsplash.com/photo-1502872364588-894d7d6ddfab?w=400' },
  { id: 2, name: 'Tamil Kuthu Mix', author: 'You', cover: 'https://images.unsplash.com/photo-1533174000220-db9284242689?w=400' },
  { id: 3, name: 'A.R. Rahman Magic', author: 'Spotify', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400' },
  { id: 4, name: 'Workout Beast', author: 'You', cover: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400' },
  { id: 5, name: '90s Nostalgia', author: 'TamilBeats', cover: 'https://images.unsplash.com/photo-1484876065684-b683eb1b5a48?w=400' },
])
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.4s ease-out forwards;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.mask-image {
  -webkit-mask-image: linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%);
  mask-image: linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%);
}
</style>
