import { Paper, Typography } from '@mui/material'
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { RankedNode } from '../api/types'

export function UtilizationBarChart({ rankedNodes, bottleneckNodeId }: { rankedNodes: RankedNode[]; bottleneckNodeId: string }) {
  const data = rankedNodes.map((rn) => ({
    name: rn.node_id,
    utilization: Math.round(rn.peak_utilization * 100),
  }))

  return (
    <Paper elevation={0} sx={{ p: 1.5, border: 1, borderColor: 'divider' }}>
      <Typography variant="caption" color="text.secondary" gutterBottom sx={{ display: "block" }}>
        Peak utilization by node
      </Typography>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2e37" />
          <XAxis dataKey="name" stroke="#9aa1ac" />
          <YAxis stroke="#9aa1ac" unit="%" />
          <Tooltip contentStyle={{ background: '#161920', border: '1px solid #2a2e37' }} formatter={(v) => `${v}%`} />
          <Bar dataKey="utilization">
            {data.map((d) => (
              <Cell key={d.name} fill={d.name === bottleneckNodeId ? '#ff6b6b' : '#5b8def'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  )
}
