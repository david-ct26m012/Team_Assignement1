import { computed, ref } from 'vue'
import type { Session } from '@/types/conference'

export function useSessionFilter(sessions: Readonly<{ value: readonly Session[] }>) {
  const selectedTrack = ref<string>('')
  const selectedDay = ref<string>('')
  const selectedLevel = ref<string>('')
  const selectedFormat = ref<string>('')

  const filtered = computed(() => {
    return sessions.value.filter((s) => {
      const trackMatch = !selectedTrack.value || s.trackId === selectedTrack.value
      const dayMatch = !selectedDay.value || s.day === selectedDay.value
      const levelMatch = !selectedLevel.value || s.level === selectedLevel.value
      const formatMatch = !selectedFormat.value || s.format === selectedFormat.value
      return trackMatch && dayMatch && levelMatch && formatMatch
    })
  })

  function reset() {
    selectedTrack.value = ''
    selectedDay.value = ''
    selectedLevel.value = ''
    selectedFormat.value = ''
  }

  return { selectedTrack, selectedDay, selectedLevel, selectedFormat, filtered, reset }
}
