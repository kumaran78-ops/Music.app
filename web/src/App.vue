<template>
  <div class="h-screen w-screen flex flex-col bg-black text-white overflow-hidden">
    <div v-if="auth.isAuthenticated" class="flex flex-1 overflow-hidden">
      <!-- Sidebar -->
      <nav class="w-64 bg-gray-900 border-r border-gray-800 p-6 flex flex-col gap-6">
        <div class="flex items-center gap-3">
          <img src="/logo.png" alt="Logo" class="w-10 h-10 rounded-xl shadow-lg shadow-purple-500/30 object-cover" />
          <h1 class="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 drop-shadow-sm">
            TamilBeats
          </h1>
        </div>
        <div class="flex flex-col gap-4 mt-8">
          <router-link to="/" class="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-lg font-medium">
            <span class="w-6 h-6 rounded-full bg-gray-800 flex items-center justify-center">🏠</span>
            Home
          </router-link>
          <router-link to="/search" class="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-lg font-medium cursor-pointer" active-class="text-white !font-bold">
            <span class="w-6 h-6 rounded-full bg-gray-800 flex items-center justify-center transition-colors">🔍</span>
            Search
          </router-link>
          <router-link to="/library" class="flex items-center gap-3 text-gray-400 hover:text-white transition-colors text-lg font-medium cursor-pointer" active-class="text-white !font-bold">
            <span class="w-6 h-6 rounded-full bg-gray-800 flex items-center justify-center transition-colors">📚</span>
            Your Library
          </router-link>
        </div>
      </nav>

      <!-- Main Content -->
      <main class="flex-1 overflow-y-auto bg-gradient-to-b from-gray-800 to-black p-8 pb-32">
        <router-view />
      </main>
    </div>

    <!-- Login/Signup View when not authenticated -->
    <div v-else class="flex-1 overflow-auto">
      <router-view />
    </div>

    <!-- Player Widget -->
    <Player v-if="auth.isAuthenticated && music.currentSong" class="fixed bottom-0 left-0 right-0" />
  </div>
</template>

<script setup>
import { useAuthStore } from './stores/authStore'
import { useMusicStore } from './stores/musicStore'
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'
import Player from './components/Player.vue'

const auth = useAuthStore()
const music = useMusicStore()
const router = useRouter()

onMounted(() => {
  if (!auth.isAuthenticated && router.currentRoute.value.path !== '/login') {
    router.push('/login')
  }
})
</script>
