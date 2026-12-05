import { Alert, Button } from '@mui/material'
import { useArchitectureStore } from '../state/useArchitectureStore'

export function RunButton() {
  const status = useArchitectureStore((s) => s.status)
  const error = useArchitectureStore((s) => s.error)
  const runSimulation = useArchitectureStore((s) => s.runSimulation)
  const nodeCount = useArchitectureStore((s) => s.nodes.length)

  return (
    <>
      <Button
        variant="contained"
        fullWidth
        disabled={status === 'loading' || nodeCount === 0}
        onClick={() => runSimulation()}
      >
        {status === 'loading' ? 'Running…' : 'Run Simulation'}
      </Button>
      {status === 'error' && error && (
        <Alert severity="error" sx={{ mt: 1, whiteSpace: 'pre-wrap' }}>
          {error}
        </Alert>
      )}
    </>
  )
}
