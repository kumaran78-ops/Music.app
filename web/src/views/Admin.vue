<template>
  <div class="space-y-10">
    <header class="flex justify-between items-center bg-gray-900/50 p-6 rounded-2xl backdrop-blur-md border border-gray-800 shadow-xl">
      <h2 class="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600 drop-shadow-sm">
        Admin Portal - Upload Center
      </h2>
      <p class="text-gray-400 font-medium tracking-wide">Manage your South Indian Database</p>
    </header>

    <!-- Tab Switch -->
    <div class="flex flex-wrap gap-3">
      <button @click="activeTab = 'single'" :class="activeTab==='single' ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-400'" class="px-5 py-2 rounded-xl font-bold transition-all">🎵 Single Song</button>
      <button @click="activeTab = 'bulk'" :class="activeTab==='bulk' ? 'bg-pink-600 text-white' : 'bg-gray-800 text-gray-400'" class="px-5 py-2 rounded-xl font-bold transition-all">📦 Bulk Import (CSV)</button>
      <button @click="activeTab = 'meta'" :class="activeTab==='meta' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400'" class="px-5 py-2 rounded-xl font-bold transition-all">⚙️ Category & Singer</button>
      <button @click="activeTab = 'ai'" :class="activeTab==='ai' ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' : 'bg-gray-800 text-gray-400'" class="px-5 py-2 rounded-xl font-bold transition-all">🤖 AI Import</button>
    </div>

    <!-- ========== SINGLE SONG UPLOAD ========== -->
    <div v-if="activeTab === 'single'" class="bg-gray-900/40 p-6 rounded-2xl border border-gray-800 shadow-lg">
      <h3 class="text-xl font-bold mb-5 text-white">🎵 Upload Single Song</h3>
      <form @submit.prevent="submitSong" class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div class="md:col-span-2">
          <label class="label">Song Title</label>
          <input v-model="songTitle" type="text" class="input" placeholder="e.g. Kannaana Kanney" required />
        </div>
        <div>
          <label class="label">Singer</label>
          <select v-model="songSingerId" class="input" required>
            <option value="" disabled>-- Select Singer --</option>
            <option v-for="s in singers" :key="s.id" :value="s.id">{{ s.name }}</option>
          </select>
        </div>
        <div>
          <label class="label">Category</label>
          <select v-model="songCategoryId" class="input" required>
            <option value="" disabled>-- Select Category --</option>
            <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
        </div>
        <div>
          <label class="label">Cover Art (Image)</label>
          <input type="file" @change="e => songCover = e.target.files[0]" class="input" accept="image/*" />
        </div>
        <div>
          <label class="label">Audio File (MP3)</label>
          <input type="file" @change="e => songAudio = e.target.files[0]" class="input" accept="audio/*" required />
        </div>
        <div class="md:col-span-2 flex items-center gap-3">
          <label class="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
            <input type="checkbox" v-model="songIsNew" class="w-4 h-4 rounded bg-gray-900 border-gray-700 text-purple-600" />
            Mark as New Release
          </label>
        </div>
        <div class="md:col-span-2">
          <button type="submit" :disabled="songLoading" class="w-full bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 disabled:opacity-50 text-white font-bold py-3 px-4 rounded-lg shadow-lg transition-all transform hover:-translate-y-1">
            {{ songLoading ? '⏳ Uploading...' : '🚀 Upload Song' }}
          </button>
        </div>
      </form>
      <p v-if="songMsg" class="mt-3 text-sm font-bold" :class="songMsg.includes('Error') || songMsg.includes('Failed') ? 'text-red-400' : 'text-green-400'">{{ songMsg }}</p>
    </div>

    <!-- ========== BULK CSV IMPORT ========== -->
    <div v-if="activeTab === 'bulk'" class="bg-gray-900/40 p-6 rounded-2xl border border-gray-800 shadow-lg space-y-6">
      <h3 class="text-xl font-bold text-white">📦 Bulk Import Songs via CSV</h3>
      <div class="bg-gray-800/60 rounded-xl p-4 border border-gray-700 space-y-2">
        <p class="text-yellow-400 font-bold text-sm">📋 CSV Format Instructions</p>
        <p class="text-gray-300 text-sm">Your CSV must have these columns (first row = header):</p>
        <code class="block bg-black/50 rounded p-2 text-green-400 text-xs mt-1">title,singerName,categoryName,audioUrl,coverUrl,isNew</code>
        <ul class="text-gray-400 text-xs list-disc list-inside space-y-1 mt-2">
          <li><span class="text-white">title</span> – Song name (required)</li>
          <li><span class="text-white">singerName</span> – Must match an existing singer name exactly</li>
          <li><span class="text-white">categoryName</span> – Must match an existing category name exactly</li>
          <li><span class="text-white">audioUrl</span> – Full URL to audio file (required)</li>
          <li><span class="text-white">coverUrl</span> – Full URL to cover image (optional)</li>
          <li><span class="text-white">isNew</span> – true or false (optional, default: true)</li>
        </ul>
        <button @click="downloadSampleCSV" class="mt-3 text-xs bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded-lg transition">⬇️ Download Sample CSV</button>
      </div>
      <div>
        <label class="label">Upload CSV File</label>
        <input type="file" @change="handleCSVFile" class="input" accept=".csv" />
      </div>
      <div v-if="csvRows.length" class="overflow-x-auto rounded-xl border border-gray-700">
        <p class="text-sm text-gray-400 px-4 pt-3">Preview: <span class="text-white font-bold">{{ csvRows.length }}</span> songs ready to import</p>
        <table class="w-full text-sm text-gray-300 mt-2">
          <thead class="text-xs uppercase text-gray-500 bg-gray-800/50">
            <tr>
              <th class="px-4 py-2 text-left">#</th>
              <th class="px-4 py-2 text-left">Title</th>
              <th class="px-4 py-2 text-left">Singer</th>
              <th class="px-4 py-2 text-left">Category</th>
              <th class="px-4 py-2 text-left">New?</th>
              <th class="px-4 py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, i) in csvRows" :key="i" class="border-t border-gray-800 hover:bg-gray-800/30">
              <td class="px-4 py-2">{{ i + 1 }}</td>
              <td class="px-4 py-2 font-medium text-white">{{ row.title }}</td>
              <td class="px-4 py-2">{{ row.singerName }}</td>
              <td class="px-4 py-2">{{ row.categoryName }}</td>
              <td class="px-4 py-2">{{ row.isNew === 'false' ? '❌' : '✅' }}</td>
              <td class="px-4 py-2">
                <span v-if="row._status === 'success'" class="text-green-400 text-xs font-bold">✅ Done</span>
                <span v-else-if="row._status === 'error'" class="text-red-400 text-xs font-bold">❌ {{ row._error }}</span>
                <span v-else-if="row._status === 'loading'" class="text-yellow-400 text-xs">⏳ Importing...</span>
                <span v-else class="text-gray-500 text-xs">Pending</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="bulkProgress.total > 0" class="space-y-1">
        <div class="flex justify-between text-sm text-gray-400">
          <span>Progress</span>
          <span>{{ bulkProgress.done }} / {{ bulkProgress.total }}</span>
        </div>
        <div class="w-full bg-gray-700 rounded-full h-2">
          <div class="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-300" :style="{width: (bulkProgress.done/bulkProgress.total*100)+'%'}"></div>
        </div>
      </div>
      <button v-if="csvRows.length" @click="startBulkImport" :disabled="bulkLoading" class="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition-all">
        {{ bulkLoading ? `⏳ Importing ${bulkProgress.done}/${bulkProgress.total}...` : `📥 Start Import (${csvRows.length} Songs)` }}
      </button>
      <p v-if="bulkMsg" class="text-sm font-bold" :class="bulkMsg.includes('Error') || bulkMsg.includes('Failed') ? 'text-red-400' : 'text-green-400'">{{ bulkMsg }}</p>
    </div>

    <!-- ========== CATEGORY & SINGER ========== -->
    <div v-if="activeTab === 'meta'" class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <section class="bg-gray-900/40 p-6 rounded-2xl border border-gray-800 shadow-lg">
        <h3 class="text-xl font-bold mb-4 text-white">🗂 Add Category</h3>
        <form @submit.prevent="submitCategory" class="flex flex-col gap-4">
          <div>
            <label class="label">Category Name</label>
            <input v-model="catName" type="text" class="input" placeholder="e.g. 90s Hits" required />
          </div>
          <button type="submit" class="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-4 rounded-lg transition-all">Create Category</button>
        </form>
        <p v-if="catMsg" class="mt-3 text-sm text-green-400 font-bold">{{ catMsg }}</p>
        <div class="mt-5">
          <p class="text-xs uppercase text-gray-500 font-bold mb-2">Existing Categories</p>
          <div class="flex flex-wrap gap-2">
            <span v-for="c in categories" :key="c.id" class="bg-gray-700 text-white text-xs px-3 py-1 rounded-full">{{ c.name }} <span class="text-gray-400">#{{ c.id }}</span></span>
          </div>
        </div>
      </section>
      <section class="bg-gray-900/40 p-6 rounded-2xl border border-gray-800 shadow-lg">
        <h3 class="text-xl font-bold mb-4 text-white">🎤 Add Singer</h3>
        <form @submit.prevent="submitSinger" class="flex flex-col gap-4">
          <div>
            <label class="label">Singer Name</label>
            <input v-model="singerName" type="text" class="input" required />
          </div>
          <div>
            <label class="label">Singer Photo</label>
            <input type="file" @change="e => singerImage = e.target.files[0]" class="input" accept="image/*" />
          </div>
          <button type="submit" class="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg transition-all">Create Singer</button>
        </form>
        <p v-if="singerMsg" class="mt-3 text-sm text-green-400 font-bold">{{ singerMsg }}</p>
        <div class="mt-5">
          <p class="text-xs uppercase text-gray-500 font-bold mb-2">Existing Singers</p>
          <div class="flex flex-wrap gap-2">
            <span v-for="s in singers" :key="s.id" class="bg-gray-700 text-white text-xs px-3 py-1 rounded-full">{{ s.name }} <span class="text-gray-400">#{{ s.id }}</span></span>
          </div>
        </div>
      </section>
    </div>

    <!-- ========== AI IMPORT ========== -->
    <div v-if="activeTab === 'ai'" class="bg-gray-900/40 p-6 rounded-2xl border border-green-900/50 shadow-lg space-y-6">
      <div class="flex items-center gap-3">
        <span class="text-3xl">🤖</span>
        <div>
          <h3 class="text-xl font-bold text-white">AI Auto-Import from JioSaavn</h3>
          <p class="text-gray-400 text-sm">Type a singer or movie name — AI will fetch & insert all songs automatically</p>
        </div>
      </div>

      <!-- Search Type Toggle -->
      <div class="flex gap-3">
        <button @click="aiType = 'singer'" :class="aiType==='singer' ? 'bg-green-600 text-white' : 'bg-gray-700 text-gray-400'" class="px-4 py-2 rounded-lg font-bold text-sm transition-all">🎤 By Singer</button>
        <button @click="aiType = 'movie'" :class="aiType==='movie' ? 'bg-emerald-600 text-white' : 'bg-gray-700 text-gray-400'" class="px-4 py-2 rounded-lg font-bold text-sm transition-all">🎬 By Movie</button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="label">{{ aiType === 'singer' ? 'Singer Name' : 'Movie Name' }}</label>
          <input v-model="aiQuery" type="text" class="input" :placeholder="aiType === 'singer' ? 'e.g. Anirudh, Sid Sriram' : 'e.g. Jailer, Leo, Vikram'" />
        </div>
        <div>
          <label class="label">Category Override (optional)</label>
          <select v-model="aiCategoryOverride" class="input">
            <option value="">Auto-detect from language</option>
            <option v-for="c in categories" :key="c.id" :value="c.name">{{ c.name }}</option>
            <option value="Tamil Hits">Tamil Hits</option>
            <option value="Telugu Hits">Telugu Hits</option>
            <option value="Hindi Hits">Hindi Hits</option>
            <option value="Melody">Melody</option>
            <option value="Dance">Dance</option>
          </select>
        </div>
      </div>

      <button @click="runAiImport" :disabled="aiLoading || !aiQuery.trim()" class="w-full py-3 rounded-xl font-bold text-white transition-all disabled:opacity-50 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400">
        {{ aiLoading ? `⏳ AI is fetching songs...` : '🚀 Fetch & Import Songs from JioSaavn' }}
      </button>

      <!-- Stats Bar -->
      <div v-if="aiSummary.total > 0" class="grid grid-cols-3 gap-3 text-center">
        <div class="bg-green-900/30 border border-green-700/50 rounded-xl p-3">
          <div class="text-2xl font-extrabold text-green-400">{{ aiSummary.inserted }}</div>
          <div class="text-xs text-gray-400">Inserted</div>
        </div>
        <div class="bg-yellow-900/30 border border-yellow-700/50 rounded-xl p-3">
          <div class="text-2xl font-extrabold text-yellow-400">{{ aiSummary.skipped }}</div>
          <div class="text-xs text-gray-400">Skipped</div>
        </div>
        <div class="bg-red-900/30 border border-red-700/50 rounded-xl p-3">
          <div class="text-2xl font-extrabold text-red-400">{{ aiSummary.errors }}</div>
          <div class="text-xs text-gray-400">Errors</div>
        </div>
      </div>

      <!-- Results Table -->
      <div v-if="aiResults.length" class="overflow-x-auto rounded-xl border border-gray-700">
        <table class="w-full text-sm text-gray-300">
          <thead class="text-xs uppercase text-gray-500 bg-gray-800/50">
            <tr>
              <th class="px-4 py-2 text-left">#</th>
              <th class="px-4 py-2 text-left">Title</th>
              <th class="px-4 py-2 text-left">Singer</th>
              <th class="px-4 py-2 text-left">Movie</th>
              <th class="px-4 py-2 text-left">Category</th>
              <th class="px-4 py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(s, i) in aiResults" :key="i" class="border-t border-gray-800 hover:bg-gray-800/20">
              <td class="px-4 py-2 text-gray-500">{{ i+1 }}</td>
              <td class="px-4 py-2 font-medium text-white">{{ s.title }}</td>
              <td class="px-4 py-2">{{ s.singer || '—' }}</td>
              <td class="px-4 py-2 text-gray-400">{{ s.movie || '—' }}</td>
              <td class="px-4 py-2 text-gray-400">{{ s.category || '—' }}</td>
              <td class="px-4 py-2">
                <span v-if="s.status === 'success'" class="text-green-400 font-bold text-xs">✅ Added</span>
                <span v-else-if="s.status === 'skipped'" class="text-yellow-400 text-xs">⚠️ {{ s.reason }}</span>
                <span v-else-if="s.status === 'error'" class="text-red-400 text-xs">❌ {{ s.reason }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p v-if="aiError" class="text-red-400 text-sm font-bold">{{ aiError }}</p>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'
const activeTab = ref('single')

// --- Data ---
const singers = ref([])
const categories = ref([])

// --- Category ---
const catName = ref('')
const catMsg = ref('')

// --- Singer ---
const singerName = ref('')
const singerImage = ref(null)
const singerMsg = ref('')

// --- Single Song ---
const songTitle = ref('')
const songSingerId = ref('')
const songCategoryId = ref('')
const songCover = ref(null)
const songAudio = ref(null)
const songIsNew = ref(true)
const songMsg = ref('')
const songLoading = ref(false)

// --- Bulk CSV ---
const csvRows = ref([])
const bulkLoading = ref(false)
const bulkMsg = ref('')
const bulkProgress = ref({ done: 0, total: 0 })

// ---------- Load Singers & Categories ----------
const loadMeta = async () => {
  try {
    const [sRes, cRes] = await Promise.all([
      fetch(`${API}/api/music/singers`),
      fetch(`${API}/api/music/categories`)
    ])
    singers.value = await sRes.json()
    categories.value = await cRes.json()
  } catch (e) {
    console.error('Failed to load singers/categories', e)
  }
}
onMounted(loadMeta)

// ---------- Category ----------
const submitCategory = async () => {
  try {
    const res = await fetch(`${API}/api/admin/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: catName.value })
    })
    const data = await res.json()
    catMsg.value = `✅ Created: ${data.name} (ID: ${data.id})`
    catName.value = ''
    await loadMeta()
  } catch {
    catMsg.value = '❌ Failed to create category'
  }
}

// ---------- Singer ----------
const submitSinger = async () => {
  try {
    singerMsg.value = 'Creating...'
    const formData = new FormData()
    formData.append('name', singerName.value)
    if (singerImage.value) formData.append('image', singerImage.value)
    const res = await fetch(`${API}/api/admin/singers`, { method: 'POST', body: formData })
    const data = await res.json()
    singerMsg.value = `✅ Created: ${data.name} (ID: ${data.id})`
    singerName.value = ''
    singerImage.value = null
    await loadMeta()
  } catch {
    singerMsg.value = '❌ Failed to create singer'
  }
}

// ---------- Single Song ----------
const submitSong = async () => {
  try {
    songLoading.value = true
    songMsg.value = ''
    const formData = new FormData()
    formData.append('title', songTitle.value)
    formData.append('singerId', songSingerId.value)
    formData.append('categoryId', songCategoryId.value)
    formData.append('isNew', songIsNew.value)
    if (songCover.value) formData.append('cover', songCover.value)
    if (songAudio.value) formData.append('audio', songAudio.value)
    const res = await fetch(`${API}/api/admin/songs`, { method: 'POST', body: formData })
    if (!res.ok) throw new Error()
    const data = await res.json()
    songMsg.value = `✅ Uploaded: "${data.title}" (ID: ${data.id})`
    songTitle.value = ''
    songAudio.value = null
    songCover.value = null
  } catch {
    songMsg.value = 'Error: Upload failed'
  } finally {
    songLoading.value = false
  }
}

// ---------- CSV Parser ----------
const handleCSVFile = (e) => {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (ev) => {
    const text = ev.target.result
    const lines = text.trim().split('\n')
    const headers = lines[0].split(',').map(h => h.trim())
    csvRows.value = lines.slice(1).map(line => {
      const vals = line.split(',').map(v => v.trim())
      const row = {}
      headers.forEach((h, i) => row[h] = vals[i] || '')
      row._status = ''
      row._error = ''
      return row
    }).filter(r => r.title)
    bulkMsg.value = ''
    bulkProgress.value = { done: 0, total: 0 }
  }
  reader.readAsText(file)
}

// ---------- Bulk Import ----------
const startBulkImport = async () => {
  bulkLoading.value = true
  bulkMsg.value = ''
  bulkProgress.value = { done: 0, total: csvRows.value.length }
  for (const row of csvRows.value) {
    row._status = 'loading'
    try {
      const res = await fetch(`${API}/api/admin/songs/url`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: row.title,
          singerName: row.singerName,
          categoryName: row.categoryName,
          audioUrl: row.audioUrl,
          coverUrl: row.coverUrl || null,
          isNew: row.isNew !== 'false'
        })
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Unknown error')
      }
      row._status = 'success'
    } catch (err) {
      row._status = 'error'
      row._error = err.message
    }
    bulkProgress.value.done++
  }
  const success = csvRows.value.filter(r => r._status === 'success').length
  const fail = csvRows.value.filter(r => r._status === 'error').length
  bulkMsg.value = `✅ Import complete: ${success} success, ${fail} failed`
  bulkLoading.value = false
}

// ---------- Download Sample CSV ----------
const downloadSampleCSV = () => {
  const csv = `title,singerName,categoryName,audioUrl,coverUrl,isNew
Kannaana Kanney,Sid Sriram,Tamil Hits,https://example.com/song1.mp3,https://example.com/cover1.jpg,true
Rowdy Baby,Dhanush,Dance,https://example.com/song2.mp3,,true`
  const blob = new Blob([csv], { type: 'text/csv' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'sample_songs_import.csv'
  a.click()
}

// ---------- AI Import ----------
const aiQuery = ref('')
const aiType = ref('singer')
const aiCategoryOverride = ref('')
const aiLoading = ref(false)
const aiResults = ref([])
const aiError = ref('')
const aiSummary = ref({ inserted: 0, skipped: 0, errors: 0, total: 0 })

const runAiImport = async () => {
  if (!aiQuery.value.trim()) return
  aiLoading.value = true
  aiError.value = ''
  aiResults.value = []
  aiSummary.value = { inserted: 0, skipped: 0, errors: 0, total: 0 }
  try {
    const res = await fetch(`${API}/api/admin/ai-import`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: aiQuery.value.trim(),
        type: aiType.value,
        categoryOverride: aiCategoryOverride.value || null
      })
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Import failed')
    aiResults.value = data.songs || []
    aiSummary.value = {
      inserted: data.inserted,
      skipped: data.skipped,
      errors: data.errors,
      total: data.songs?.length || 0
    }
    await loadMeta()
  } catch (err) {
    aiError.value = '❌ ' + err.message
  } finally {
    aiLoading.value = false
  }
}
</script>

<style scoped>
.label {
  display: block;
  font-size: 0.7rem;
  font-weight: 700;
  color: #9ca3af;
  margin-bottom: 0.25rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.input {
  width: 100%;
  background: rgba(0,0,0,0.5);
  border: 1px solid #374151;
  border-radius: 0.5rem;
  padding: 0.5rem 0.75rem;
  color: white;
  outline: none;
  transition: border-color 0.2s;
}
.input:focus {
  border-color: #a855f7;
}
</style>
