import { Chip, List, ListItem, ListItemText, Paper, Stack, Typography } from '@mui/material'
import type { Bottleneck } from '../api/types'

const severityColor: Record<Bottleneck['severity'], 'error' | 'warning' | 'success'> = {
  saturated: 'error',
  near_capacity: 'warning',
  healthy: 'success',
}

export function BottleneckExplanation({ bottleneck }: { bottleneck: Bottleneck }) {
  return (
    <Paper elevation={0} sx={{ mt: 2, p: 1.5, border: 1, borderColor: 'divider' }}>
      <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: 'center' }}>
        <Chip
          size="small"
          color={severityColor[bottleneck.severity]}
          label={bottleneck.severity.replace('_', ' ')}
          sx={{ fontWeight: 700, textTransform: 'uppercase', fontSize: 10 }}
        />
        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
          {bottleneck.bottleneck_node_name || bottleneck.bottleneck_node_id}
        </Typography>
      </Stack>

      <Typography variant="body2" color="text.secondary" sx={{ mb: bottleneck.suggestions.length > 0 ? 1 : 0 }}>
        {bottleneck.reason}
      </Typography>

      {bottleneck.suggestions.length > 0 && (
        <>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
            Try instead:
          </Typography>
          <List dense disablePadding sx={{ listStyleType: 'disc', pl: 2.5 }}>
            {bottleneck.suggestions.map((s) => (
              <ListItem key={s} disablePadding sx={{ display: 'list-item' }}>
                <ListItemText primary={s} slotProps={{ primary: { variant: 'body2' } }} />
              </ListItem>
            ))}
          </List>
        </>
      )}
    </Paper>
  )
}
