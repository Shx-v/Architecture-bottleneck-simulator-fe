import { Alert, Box, Stack, Typography } from '@mui/material'
import { useArchitectureStore } from '../state/useArchitectureStore'
import { ThroughputLatencyChart } from './ThroughputLatencyChart'
import { UtilizationBarChart } from './UtilizationBarChart'
import { BottleneckExplanation } from './BottleneckExplanation'

export function ReportView() {
  const status = useArchitectureStore((s) => s.status)
  const report = useArchitectureStore((s) => s.simulationResult)

  const emptySx = { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' } as const

  if (status === 'idle') {
    return (
      <Box sx={emptySx}>
        <Typography color="text.secondary" variant="body2">
          Configure traffic and click Run Simulation to see a report.
        </Typography>
      </Box>
    )
  }
  if (status === 'loading') {
    return (
      <Box sx={emptySx}>
        <Typography color="text.secondary" variant="body2">
          Running simulation…
        </Typography>
      </Box>
    )
  }
  if (status === 'error' || !report) {
    return (
      <Box sx={emptySx}>
        <Typography color="text.secondary" variant="body2">
          No report yet — fix the error above and run again.
        </Typography>
      </Box>
    )
  }

  const { summary } = report

  return (
    <Box sx={{ flex: 1, p: 2, overflowY: 'auto' }}>
      <Stack direction="row" spacing={4} sx={{ mb: 1.5 }}>
        <SummaryStat label="Throughput" value={`${Math.round(summary.overall_throughput_rps)} req/s`} />
        <SummaryStat label="Latency p50" value={`${Math.round(summary.latency_ms_p50)} ms`} />
        <SummaryStat label="Latency p95" value={`${Math.round(summary.latency_ms_p95)} ms`} />
        <SummaryStat label="Max latency" value={`${Math.round(summary.max_latency_ms)} ms`} />
      </Stack>

      <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap' }}>
        <Box sx={{ flex: '1 1 420px', minWidth: 320 }}>
          <ThroughputLatencyChart timeseries={report.timeseries} />
        </Box>
        <Box sx={{ flex: '1 1 420px', minWidth: 320 }}>
          <UtilizationBarChart rankedNodes={report.bottleneck.ranked_nodes} bottleneckNodeId={report.bottleneck.bottleneck_node_id} />
        </Box>
      </Stack>

      <BottleneckExplanation bottleneck={report.bottleneck} />

      {report.warnings && report.warnings.length > 0 && (
        <Stack spacing={0.5} sx={{ mt: 1.5 }}>
          {report.warnings.map((w) => (
            <Alert key={w} severity="warning" variant="outlined">
              {w}
            </Alert>
          ))}
        </Stack>
      )}
    </Box>
  )
}

function SummaryStat({ label, value }: { label: string; value: string }) {
  return (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
        {value}
      </Typography>
      <Typography variant="overline" color="text.secondary" sx={{ lineHeight: 1 }}>
        {label}
      </Typography>
    </Box>
  )
}
