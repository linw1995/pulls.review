import { useLocalStorage } from '@vueuse/core'
import { computed, ref } from 'vue'

type DiffLayout = 'split' | 'unified'

/**
 * A single ambient preference shared across every diff view (GitHub PR pages, the
 * upload page, the embed) - a plain module-level singleton, like `dark.ts`'s
 * `isDark`, persisted the same way.
 */
const savedLayout = useLocalStorage<DiffLayout>('diffs:layout', 'split')
export const launchLayout = ref<DiffLayout>()
export const layout = computed({
  get: () => launchLayout.value ?? savedLayout.value,
  set(value: DiffLayout) {
    if (launchLayout.value !== undefined)
      launchLayout.value = value
    else
      savedLayout.value = value
  },
})
