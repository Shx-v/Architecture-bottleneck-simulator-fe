import { Chip, Paper, Stack, TextField, Typography } from '@mui/material'
import { useArchitectureStore } from '../state/useArchitectureStore'

// Renders fields generically from the selected node's component-type
// metadata (fetched from GET /api/components) — no per-type hardcoded form,
// so adding a 5th component type later requires no frontend changes here.
export function ConfigPanel() {
  const nodes = useArchitectureStore((s) => s.nodes)
  const edges = useArchitectureStore((s) => s.edges)
  const componentsMetadata = useArchitectureStore((s) => s.componentsMetadata)
  const selectedNodeId = useArchitectureStore((s) => s.selectedNodeId)
  const selectedEdgeId = useArchitectureStore((s) => s.selectedEdgeId)
  const updateNodeConfig = useArchitectureStore((s) => s.updateNodeConfig)
  const updateNodeName = useArchitectureStore((s) => s.updateNodeName)
  const updateEdgeWeight = useArchitectureStore((s) => s.updateEdgeWeight)
  const entryNodeId = useArchitectureStore((s) => s.entryNodeId())

  const selectedNode = nodes.find((n) => n.id === selectedNodeId)
  const selectedEdge = edges.find((e) => e.id === selectedEdgeId)

  const panelSx = { width: 260, flexShrink: 0, m: '8px 8px 8px 0', p: 1.5, overflowY: 'auto', border: 1, borderColor: 'divider' } as const

  if (selectedNode) {
    const meta = componentsMetadata.find((m) => m.type === selectedNode.data.componentType)
    return (
      <Paper component="aside" square elevation={0} sx={panelSx}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
          {meta?.display_name ?? selectedNode.data.componentType}
        </Typography>
        {selectedNode.id === entryNodeId && (
          <Chip label="Entry node" size="small" color="primary" variant="outlined" sx={{ mb: 1.5 }} />
        )}

        <Stack spacing={2}>
          <TextField
            label="Name"
            size="small"
            fullWidth
            value={selectedNode.data.name}
            onChange={(e) => updateNodeName(selectedNode.id, e.target.value)}
          />

          {meta?.fields.map((f) => (
            <TextField
              key={f.key}
              label={f.label}
              type="number"
              size="small"
              fullWidth
              slotProps={{ htmlInput: { min: f.min, max: f.max, step: 'any' } }}
              value={selectedNode.data.config[f.key] ?? f.default}
              onChange={(e) => updateNodeConfig(selectedNode.id, f.key, Number(e.target.value))}
            />
          ))}
        </Stack>
      </Paper>
    )
  }

  if (selectedEdge) {
    return (
      <Paper component="aside" square elevation={0} sx={panelSx}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
          Edge: {selectedEdge.source} → {selectedEdge.target}
        </Typography>
        <TextField
          label="Weight (fraction of source's outflow sent down this edge)"
          type="number"
          size="small"
          fullWidth
          slotProps={{ htmlInput: { min: 0.01, max: 1, step: 0.05 } }}
          value={selectedEdge.data?.weight ?? 1}
          onChange={(e) => updateEdgeWeight(selectedEdge.id, Number(e.target.value))}
        />
      </Paper>
    )
  }

  return (
    <Paper component="aside" square elevation={0} sx={panelSx}>
      <Typography variant="body2" color="text.secondary">
        Select a node or edge to configure it.
      </Typography>
    </Paper>
  )
}
