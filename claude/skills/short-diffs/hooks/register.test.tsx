import { expect, test } from 'claude-code/testing'

const row = (tool: string, output: unknown, more = {}) =>
  ({
    plugin: 'short-diffs',
    component: 'ToolResult',
    requestId: 'toolu_1',
    surface: 'terminal',
    props: { tool_use_id: 'toolu_1', tool, output, isErrored: false, ...more },
  }) as const

const patch = (...lines: string[]) => [
  { oldStart: 1, oldLines: 1, newStart: 1, newLines: 1, lines },
]

const edit = (...lines: string[]) => ({
  filePath: '/a.txt',
  oldString: 'a',
  newString: 'b',
  originalFile: 'a',
  structuredPatch: patch(...lines),
  userModified: false,
  replaceAll: false,
})

const create = (content: string) => ({
  type: 'create',
  filePath: '/a.txt',
  content,
  structuredPatch: [],
  originalFile: null,
})

const cases = [
  ['added', row('Edit', edit(' x', '+a', '+b')), 'Added 2 lines'],
  ['removed', row('Edit', edit('-a', ' x')), 'Removed 1 line'],
  ['both', row('Edit', edit('-a', '+b', '+c')), 'Added 2 lines, removed 1 line'],
  ['new file', row('Write', create('a\nb\n')), 'Wrote 2 lines'],
  ['ctrl+o', row('Edit', edit('+a'), { isExpanded: true }), 'engine'],
  ['error', row('Edit', 'String not found', { isErrored: true }), 'engine'],
  ['staged', row('Edit', { ...edit('+a'), staged: true }), 'engine'],
  ['other tool', row('Bash', { stdout: 'hi', stderr: '' }), 'engine'],
  ['desktop', { ...row('Edit', edit('+a')), surface: 'desktop' }, 'engine'],
] as const

for (const [name, site, expected] of cases) {
  test(`${name}: ${expected}`, async ($, on) => {
    on('ui.render', ($, e) => {
      const { Text } = $.ui.resolve(e)

      return <Text>engine</Text>
    })

    const ui = await $.ui.mount(site as never)
    const texts = await ui.find({ type: 'Text', text: new RegExp(`^${expected}$`) })
    expect(texts?.text).toBe(expected)
    await ui.unmount()
  })
}
