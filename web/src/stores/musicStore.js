import { defineStore } from 'pinia'
import { Howl } from 'howler'

export const useMusicStore = defineStore('music', {
  state: () => ({
    currentSong: null,
    queue: [],
    isPlaying: false,
    player: null,
    progress: 0,
    duration: 0,
  }),
  actions: {
    playSong(song, queue = [song]) {
      if (this.player) {
        this.player.unload()
      }
      
      this.currentSong = song
      this.queue = queue
      this.isPlaying = true

      this.player = new Howl({
        src: [song.audioUrl],
        html5: true,
        onplay: () => {
          this.duration = this.player.duration()
          requestAnimationFrame(this.step.bind(this))
        },
        onend: () => {
          this.nextSong()
        }
      })
      this.player.play()
    },
    pause() {
      if (this.player) {
        this.player.pause()
        this.isPlaying = false
      }
    },
    resume() {
      if (this.player) {
        this.player.play()
        this.isPlaying = true
      }
    },
    nextSong() {
      const currentIndex = this.queue.findIndex(s => s.id === this.currentSong.id)
      if (currentIndex !== -1 && currentIndex < this.queue.length - 1) {
        this.playSong(this.queue[currentIndex + 1], this.queue)
      } else {
        this.isPlaying = false
      }
    },
    step() {
      if (this.player && this.isPlaying) {
        this.progress = this.player.seek()
        requestAnimationFrame(this.step.bind(this))
      }
    }
  }
})
