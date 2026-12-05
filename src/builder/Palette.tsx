import { Box, List, ListItemButton, ListItemText, Paper, Typography } from '@mui/material'
import { useArchitectureStore } from '../state/useArchitectureStore'
import { nodeTypeColors } from './nodeTypes/nodeTypeRegistry'

// Drag a component type onto the canvas to add it. Clicking also works
// (adds the node at a default position) for accessibility / non-mouse use.
export function Palette() {
  const componentsMetadata = useArchitectureStore((s) => s.componentsMetadata)
  const nodeCount = useArchitectureStore((s) => s.nodes.length)
  const addNode = useArchitectureStore((s) => s.addNode)

  // Spread click-added nodes out in a simple grid so they don't stack on
  // top of each other; precise placement is what drag-and-drop is for.
  const nextClickPosition = () => ({
    x: 80 + (nodeCount % 4) * 200,
    y: 80 + Math.floor(nodeCount / 4) * 140,
  })

  return (
    <Paper
      component="aside"
      square
      elevation={0}
      sx={{ width: 180, flexShrink: 0, m: 1, p: 1.25, overflowY: 'auto', border: 1, borderColor: 'divider' }}
    >
      <Typography variant="overline" color="text.secondary" sx={{ pl: 1 }}>
        Components
      </Typography>
      <List dense disablePadding>
        {componentsMetadata.map((meta) => (
          <ListItemButton
            key={meta.type}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('application/x-component-type', meta.type)
              e.dataTransfer.effectAllowed = 'move'

              // Chrome's automatic drag-ghost snapshot of this row sometimes
              // captures neighboring list items too (an MUI ButtonBase/ripple
              // layering quirk), rendering a garbled floating box. Supply a
              // small, clean custom drag image instead of the broken default.
              const preview = document.createElement('div')
              preview.textContent = meta.display_name
              preview.style.cssText =
                'position:absolute;top:-1000px;padding:4px 10px;background:#161920;color:#e6e8eb;' +
                'border:1px solid #2a2e37;border-radius:6px;font-size:13px;font-family:inherit;white-space:nowrap;'
              document.body.appendChild(preview)
              e.dataTransfer.setDragImage(preview, 10, 10)
              setTimeout(() => document.body.removeChild(preview), 0)
            }}
            onClick={() => addNode(meta.type, nextClickPosition())}
            title={meta.description}
            sx={{ borderRadius: 1, gap: 1 }}
          >
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: nodeTypeColors[meta.type], flexShrink: 0 }} />
            <ListItemText primary={meta.display_name} />
          </ListItemButton>
        ))}
      </List>
      {componentsMetadata.length === 0 && (
        <Typography variant="caption" color="text.secondary" sx={{ pl: 1 }}>
          Loading…
        </Typography>
      )}
    </Paper>
  )
}
