import { describe, expect, it } from 'vitest'
import { parseLaunchSettings } from './launch-settings'

describe('launch settings', () => {
  it('leaves unspecified preferences alone', () => {
    expect(parseLaunchSettings({})).toEqual({})
    expect(parseLaunchSettings({ 'local-agent': 'pi' })).toEqual({ localAgent: { name: 'pi', model: '' } })
  })

  it('passes the model ID through to the selected agent', () => {
    expect(parseLaunchSettings({ 'diff-layout': 'unified', 'local-agent': 'opencode', 'agent-model': 'vendor/model' }))
      .toEqual({ diffLayout: 'unified', localAgent: { name: 'opencode', model: 'vendor/model' } })
  })

  it('rejects invalid overrides before serving', () => {
    expect(() => parseLaunchSettings({ 'diff-layout': 'inline' })).toThrow('--diff-layout')
    expect(() => parseLaunchSettings({ 'local-agent': 'unknown' })).toThrow('--local-agent')
    expect(() => parseLaunchSettings({ 'agent-model': 'sonnet' })).toThrow('--agent-model requires --local-agent')
    expect(() => parseLaunchSettings({ 'local-agent': 'claude', 'agent-model': ' ' })).toThrow('--agent-model')
  })
})
