import { MenuItem, Paper, Stack, TextField, Typography } from '@mui/material'
import { useArchitectureStore } from '../state/useArchitectureStore'
import type { TrafficPattern } from '../api/types'

export function TrafficConfigPanel() {
  const trafficConfig = useArchitectureStore((s) => s.trafficConfig)
  const setTrafficConfig = useArchitectureStore((s) => s.setTrafficConfig)

  const setPattern = (pattern: TrafficPattern) => {
    const defaults = {
      constant: { rps: 100 },
      ramp_up: { start_rps: 10, end_rps: 2000 },
      spike: { baseline_rps: 500, spike_rps: 5000, spike_start_second: 20, spike_end_second: 30 },
    }[pattern]
    setTrafficConfig({ ...trafficConfig, pattern, params: defaults })
  }

  const setParam = (key: string, value: number) => {
    setTrafficConfig({ ...trafficConfig, params: { ...trafficConfig.params, [key]: value } })
  }

  const rowSx = { display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 1 } as const
  const numberFieldProps = { type: 'number', size: 'small', sx: { width: 120 } } as const

  return (
    <Paper elevation={0} sx={{ p: 1.25, border: 1, borderColor: 'divider' }}>
      <Typography variant="overline" color="text.secondary" gutterBottom sx={{ display: "block" }}>
        Traffic
      </Typography>

      <Stack spacing={1.5}>
        <Stack sx={rowSx}>
          <Typography variant="body2" color="text.secondary">
            Pattern
          </Typography>
          <TextField
            select
            size="small"
            sx={{ width: 120 }}
            value={trafficConfig.pattern}
            onChange={(e) => setPattern(e.target.value as TrafficPattern)}
          >
            <MenuItem value="constant">Constant</MenuItem>
            <MenuItem value="ramp_up">Ramp-up</MenuItem>
            <MenuItem value="spike">Spike</MenuItem>
          </TextField>
        </Stack>

        <Stack sx={rowSx}>
          <Typography variant="body2" color="text.secondary">
            Duration (s)
          </Typography>
          <TextField
            {...numberFieldProps}
            slotProps={{ htmlInput: { min: 1, max: 300 } }}
            value={trafficConfig.duration_seconds}
            onChange={(e) => setTrafficConfig({ ...trafficConfig, duration_seconds: Number(e.target.value) })}
          />
        </Stack>

        <Stack sx={rowSx}>
          <Typography variant="body2" color="text.secondary">
            Step (s)
          </Typography>
          <TextField
            {...numberFieldProps}
            slotProps={{ htmlInput: { min: 1 } }}
            value={trafficConfig.step_seconds}
            onChange={(e) => setTrafficConfig({ ...trafficConfig, step_seconds: Number(e.target.value) })}
          />
        </Stack>

        {trafficConfig.pattern === 'constant' && (
          <Stack sx={rowSx}>
            <Typography variant="body2" color="text.secondary">
              RPS
            </Typography>
            <TextField
              {...numberFieldProps}
              slotProps={{ htmlInput: { min: 0 } }}
              value={trafficConfig.params.rps ?? 0}
              onChange={(e) => setParam('rps', Number(e.target.value))}
            />
          </Stack>
        )}

        {trafficConfig.pattern === 'ramp_up' && (
          <>
            <Stack sx={rowSx}>
              <Typography variant="body2" color="text.secondary">
                Start RPS
              </Typography>
              <TextField
                {...numberFieldProps}
                slotProps={{ htmlInput: { min: 0 } }}
                value={trafficConfig.params.start_rps ?? 0}
                onChange={(e) => setParam('start_rps', Number(e.target.value))}
              />
            </Stack>
            <Stack sx={rowSx}>
              <Typography variant="body2" color="text.secondary">
                End RPS
              </Typography>
              <TextField
                {...numberFieldProps}
                slotProps={{ htmlInput: { min: 0 } }}
                value={trafficConfig.params.end_rps ?? 0}
                onChange={(e) => setParam('end_rps', Number(e.target.value))}
              />
            </Stack>
          </>
        )}

        {trafficConfig.pattern === 'spike' && (
          <>
            <Stack sx={rowSx}>
              <Typography variant="body2" color="text.secondary">
                Baseline RPS
              </Typography>
              <TextField
                {...numberFieldProps}
                slotProps={{ htmlInput: { min: 0 } }}
                value={trafficConfig.params.baseline_rps ?? 0}
                onChange={(e) => setParam('baseline_rps', Number(e.target.value))}
              />
            </Stack>
            <Stack sx={rowSx}>
              <Typography variant="body2" color="text.secondary">
                Spike RPS
              </Typography>
              <TextField
                {...numberFieldProps}
                slotProps={{ htmlInput: { min: 0 } }}
                value={trafficConfig.params.spike_rps ?? 0}
                onChange={(e) => setParam('spike_rps', Number(e.target.value))}
              />
            </Stack>
            <Stack sx={rowSx}>
              <Typography variant="body2" color="text.secondary">
                Spike start (s)
              </Typography>
              <TextField
                {...numberFieldProps}
                slotProps={{ htmlInput: { min: 0 } }}
                value={trafficConfig.params.spike_start_second ?? 0}
                onChange={(e) => setParam('spike_start_second', Number(e.target.value))}
              />
            </Stack>
            <Stack sx={rowSx}>
              <Typography variant="body2" color="text.secondary">
                Spike end (s)
              </Typography>
              <TextField
                {...numberFieldProps}
                slotProps={{ htmlInput: { min: 0 } }}
                value={trafficConfig.params.spike_end_second ?? 0}
                onChange={(e) => setParam('spike_end_second', Number(e.target.value))}
              />
            </Stack>
          </>
        )}
      </Stack>
    </Paper>
  )
}
