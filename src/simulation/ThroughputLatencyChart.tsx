import { Paper, Typography } from '@mui/material'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { TimeseriesPoint } from '../api/types'

export function ThroughputLatencyChart({ timeseries }: { timeseries: TimeseriesPoint[] }) {
  const data = timeseries.map((t) => ({
    second: t.second,
    offered_rps: Math.round(t.offered_rps),
    achieved_rps: Math.round(t.achieved_rps),
    latency_ms: Math.round(t.end_to_end_latency_ms),
  }))

  return (
    <Paper elevation={0} sx={{ p: 1.5, border: 1, borderColor: 'divider' }}>
      <Typography variant="caption" color="text.secondary" gutterBottom sx={{ display: "block" }}>
        Throughput & Latency over time
      </Typography>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2e37" />
          <XAxis dataKey="second" stroke="#9aa1ac" label={{ value: 'second', position: 'insideBottom', offset: -4, fill: '#9aa1ac' }} />
          <YAxis yAxisId="left" stroke="#9aa1ac" label={{ value: 'req/s', angle: -90, position: 'insideLeft', fill: '#9aa1ac' }} />
          <YAxis yAxisId="right" orientation="right" stroke="#9aa1ac" label={{ value: 'ms', angle: 90, position: 'insideRight', fill: '#9aa1ac' }} />
          <Tooltip contentStyle={{ background: '#161920', border: '1px solid #2a2e37' }} />
          <Legend />
          <Line yAxisId="left" type="monotone" dataKey="offered_rps" name="Offered (req/s)" stroke="#5b8def" dot={false} />
          <Line yAxisId="left" type="monotone" dataKey="achieved_rps" name="Achieved (req/s)" stroke="#4caf50" dot={false} />
          <Line yAxisId="right" type="monotone" dataKey="latency_ms" name="End-to-end latency (ms)" stroke="#ff6b6b" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  )
}
