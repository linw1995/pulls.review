import { expect, it } from 'vitest'
import { nextTick } from 'vue'
import { launchLayout, layout } from './layout'
import { launchAgent, settings } from './settings'

it('keeps launch choices in memory while unrelated settings still persist', async () => {
  layout.value = 'split'
  settings.value = { ...settings.value, llm: { ...settings.value.llm, provider: 'anthropic', agent: 'codex', agentModel: 'saved' } }
  launchLayout.value = 'unified'
  launchAgent.value = { provider: 'local-agent', agent: 'pi', agentModel: '' }
  expect(layout.value).toBe('unified')
  expect(settings.value.llm).toMatchObject({ provider: 'local-agent', agent: 'pi', agentModel: '' })

  settings.value = { ...settings.value, githubToken: 'updated', llm: { ...settings.value.llm, agentModel: 'temporary' } }
  expect(settings.value.llm.agentModel).toBe('temporary')
  await nextTick()
  expect(localStorage.getItem('diffs:layout')).toBe('split')
  expect(JSON.parse(localStorage.getItem('diffs:settings')!)).toMatchObject({
    githubToken: 'updated',
    llm: { provider: 'anthropic', agent: 'codex', agentModel: 'saved' },
  })
})
