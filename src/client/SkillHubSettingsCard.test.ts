import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'
import { SkillHubSettingsCard, SkillHubSettingsCardController, type SkillHubSettingsCardProps } from './SkillHubSettingsCard.tsx'
import { zhSettings } from './locales/settings.ts'

it('renders the fields immediately without a disclosure or a second plugin switch', () => {
  const scope = {
    getSnapshot: () => ({ status: 'ready', writable: true, value: { enabled: false, showUseTime: false } }),
    subscribe: () => () => {}, set: vi.fn(), unset: vi.fn(),
  }
  const face = new SkillHubSettingsCardController(scope).inject()
  const state = face.hooks.skillHubSettingsCard.getSnapshot()
  expect(state).not.toHaveProperty('enabled')
  const html = renderToStaticMarkup(createElement(SkillHubSettingsCard, {
    ...face, useSkillHubSettingsCard: () => state, t: (key: keyof typeof zhSettings) => zhSettings[key],
  } as unknown as SkillHubSettingsCardProps))
  expect(html).not.toMatch(/aria-expanded|展开设置|启用插件/)
  expect(html).toContain('skill-hub-dot-model-color')
  expect(html).toContain('skill-hub-github-token')
  expect(html.match(/role="switch"/g)).toHaveLength(3)
  expect(html).toContain('aria-checked="false"')
  expect(html).toContain('放弃修改')
  expect(scope.set).not.toHaveBeenCalled()
})
