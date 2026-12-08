import { create } from 'zustand'

export const usePlayerStore = create((set, get) => ({
  currentSong: null,
  queue: [],
  isPlaying: false,
  volume: 0.7,
  currentTime: 0,
  duration: 0,
  shuffle: false,
  repeat: 'off', // 'off', 'all', 'one'
  
  playSong: (song) => set({ currentSong: song, isPlaying: true }),
  
  pause: () => set({ isPlaying: false }),
  
  resume: () => set({ isPlaying: true }),
  
  togglePlayPause: () => set((state) => ({ isPlaying: !state.isPlaying })),
  
  nextSong: () => {
    const { queue, currentSong, repeat } = get()
    
    if (!currentSong || queue.length === 0) return
    
    const currentIndex = queue.findIndex(s => s.id === currentSong.id)
    
    if (repeat === 'one') {
      // Replay current song
      set({ currentTime: 0 })
      return
    }
    
    let nextIndex = currentIndex + 1
    
    if (nextIndex >= queue.length) {
      if (repeat === 'all') {
        nextIndex = 0
      } else {
        // End of queue
        set({ isPlaying: false })
        return
      }
    }
    
    set({ currentSong: queue[nextIndex], isPlaying: true, currentTime: 0 })
  },
  
  previousSong: () => {
    const { queue, currentSong, currentTime } = get()
    
    if (!currentSong || queue.length === 0) return
    
    // If more than 3 seconds played, restart current song
    if (currentTime > 3) {
      set({ currentTime: 0 })
      return
    }
    
    const currentIndex = queue.findIndex(s => s.id === currentSong.id)
    const prevIndex = currentIndex - 1
    
    if (prevIndex < 0) {
      set({ currentTime: 0 })
      return
    }
    
    set({ currentSong: queue[prevIndex], isPlaying: true, currentTime: 0 })
  },
  
  setQueue: (songs, startIndex = 0) => {
    set({
      queue: songs,
      currentSong: songs[startIndex],
      isPlaying: true,
      currentTime: 0
    })
  },
  
  addToQueue: (song) => {
    set((state) => ({ queue: [...state.queue, song] }))
  },
  
  setVolume: (volume) => set({ volume }),
  
  setCurrentTime: (time) => set({ currentTime: time }),
  
  setDuration: (duration) => set({ duration }),
  
  toggleShuffle: () => set((state) => ({ shuffle: !state.shuffle })),
  
  toggleRepeat: () => {
    set((state) => {
      const modes = ['off', 'all', 'one']
      const currentIndex = modes.indexOf(state.repeat)
      const nextIndex = (currentIndex + 1) % modes.length
      return { repeat: modes[nextIndex] }
    })
  },
}))
