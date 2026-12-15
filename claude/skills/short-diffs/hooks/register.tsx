import type { Register } from 'claude-code'

type FileResult = {
  content?: string
  structuredPatch: readonly { lines: readonly string[] }[]
  staged?: boolean
}

const isFileResult = (output: unknown): output is FileResult =>
  typeof output === 'object' &&
  output !== null &&
  Array.isArray((output as { structuredPatch?: unknown }).structuredPatch)

const lines = (n: number) => `${n} ${n === 1 ? 'line' : 'lines'}`

/** The one line to draw, or undefined where the engine's own should stand. */
const summarize = ({ content, structuredPatch }: FileResult) => {
  const changed = structuredPatch.flatMap(hunk => hunk.lines)
  const added = changed.filter(line => line.startsWith('+')).length
  const removed = changed.filter(line => line.startsWith('-')).length

  if (added > 0 && removed > 0) {
    return `Added ${lines(added)}, removed ${lines(removed)}`
  }
  if (added > 0) return `Added ${lines(added)}`
  if (removed > 0) return `Removed ${lines(removed)}`

  // A new file has no patch, only its content.
  return content
    ? `Wrote ${lines(content.replace(/\n$/, '').split('\n').length)}`
    : undefined
}

export const register: Register = on => {
  on('ui.render', { component: 'ToolResult' }, ($, e, next) => {
    const { tool, output, isErrored, isExpanded } = e.props
    const isDiff = tool === 'Edit' || tool === 'Write'

    if (
      e.surface !== 'terminal' ||
      !isDiff ||
      isErrored ||
      isExpanded ||
      !isFileResult(output) ||
      output.staged
    ) {
      return next(e)
    }

    const summary = summarize(output)
    if (summary === undefined) return next(e)

    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box>
        <Text dimColor>{'  ⎿  '}</Text>
        <Text>{summary}</Text>
      </Box>
    )
  })
}
