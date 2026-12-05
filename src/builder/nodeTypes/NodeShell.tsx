import { Handle, Position, type NodeProps } from '@xyflow/react'
import { Box, Paper, Typography } from '@mui/material'
import { useArchitectureStore } from '../../state/useArchitectureStore'
import type { ArchNode } from '../../api/adapter'

interface NodeShellProps extends NodeProps<ArchNode> {
  label: string
  color: string
}

// Shared presentational shell for all 4 component node types: an icon/color
// swatch, the node's name, and (once a simulation has run) a small live
// utilization badge read straight from the last timeseries point for this
// node id, so saturated nodes are visually obvious on the canvas itself.
export function NodeShell({ id, data, selected, label, color }: NodeShellProps) {
  const latestStats = useArchitectureStore((s) => {
    const ts = s.simulationResult?.timeseries
    return ts && ts.length > 0 ? ts[ts.length - 1].nodes[id] : undefined
  })

  return (
    <Paper
      elevation={0}
      sx={{
        border: 1,
        borderColor: selected ? color : 'divider',
        borderRadius: 1.5,
        minWidth: 160,
        boxShadow: selected ? `0 0 0 2px ${color}55` : undefined,
      }}
    >
      <Handle type="target" position={Position.Top} />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.25, py: 1 }}>
        <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: color, flexShrink: 0 }} />
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="overline" color="text.secondary" sx={{ lineHeight: 1.2, display: 'block' }}>
            {label}
          </Typography>
          <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
            {data.name || id}
          </Typography>
        </Box>
      </Box>
      {latestStats && (
        <Box
          sx={{
            fontSize: 11,
            px: 1.25,
            py: 0.5,
            borderTop: 1,
            borderColor: 'divider',
            color: latestStats.saturated ? 'error.main' : 'text.secondary',
          }}
        >
          ρ {(latestStats.utilization * 100).toFixed(0)}% {latestStats.saturated ? '· saturated' : ''}
        </Box>
      )}
      <Handle type="source" position={Position.Bottom} />
    </Paper>
  )
}
