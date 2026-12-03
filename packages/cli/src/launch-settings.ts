import type { LaunchSettings } from '@pulls.review/core/local-rpc'
import { isLocalAgentName, LOCAL_AGENT_NAMES } from '@pulls.review/core/analyze'

export function parseLaunchSettings(flags: { 'diff-layout'?: string, 'local-agent'?: string, 'agent-model'?: string }): LaunchSettings {
  const layout = flags['diff-layout']
  const agent = flags['local-agent']
  const model = flags['agent-model']
  if (layout !== undefined && layout !== 'split' && layout !== 'unified')
    throw new Error('--diff-layout must be split or unified.')
  if (agent !== undefined && !isLocalAgentName(agent))
    throw new Error(`--local-agent must be one of: ${LOCAL_AGENT_NAMES.join(', ')}.`)
  if (model !== undefined && !agent)
    throw new Error('--agent-model requires --local-agent.')
  if (model !== undefined && !model.trim())
    throw new Error('--agent-model needs a model ID.')
  return { diffLayout: layout, localAgent: agent ? { name: agent, model: model ?? '' } : undefined }
}
