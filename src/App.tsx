import { useEffect } from 'react'
import { ReactFlowProvider } from '@xyflow/react'
import { Box, Chip, Stack, Typography } from '@mui/material'
import { useArchitectureStore } from './state/useArchitectureStore'
import { Palette } from './builder/Palette'
import { FlowCanvas } from './builder/FlowCanvas'
import { ConfigPanel } from './builder/ConfigPanel'
import { TrafficConfigPanel } from './traffic/TrafficConfigPanel'
import { RunButton } from './simulation/RunButton'
import { ReportView } from './simulation/ReportView'

function App() {
  const loadComponentsMetadata = useArchitectureStore((s) => s.loadComponentsMetadata)
  const metadataLoaded = useArchitectureStore((s) => s.metadataLoaded)
  const componentsMetadata = useArchitectureStore((s) => s.componentsMetadata)

  useEffect(() => {
    loadComponentsMetadata().catch((err) => {
      console.error('failed to load component metadata from the backend', err)
    })
  }, [loadComponentsMetadata])

  return (
    <ReactFlowProvider>
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ px: 2, py: 1, borderBottom: 1, borderColor: 'divider', flexShrink: 0, alignItems: 'center' }}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Architecture Bottleneck Simulator
          </Typography>
          <Chip
            size="small"
            variant="outlined"
            color={metadataLoaded ? 'success' : 'default'}
            label={
              metadataLoaded
                ? `${componentsMetadata.length} component types loaded from backend`
                : 'Connecting to backend…'
            }
          />
        </Stack>

        <Box sx={{ flex: '1 1 55%', display: 'flex', minHeight: 0 }}>
          <Palette />
          <FlowCanvas />
          <ConfigPanel />
        </Box>

        <Box sx={{ flex: '1 1 45%', display: 'flex', minHeight: 0, borderTop: 1, borderColor: 'divider' }}>
          <Stack sx={{ width: 320, flexShrink: 0, p: 1.25, gap: 1, overflowY: 'auto' }}>
            <TrafficConfigPanel />
            <RunButton />
          </Stack>
          <ReportView />
        </Box>
      </Box>
    </ReactFlowProvider>
  )
}

export default App
