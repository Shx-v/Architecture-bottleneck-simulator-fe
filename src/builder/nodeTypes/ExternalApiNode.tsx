import type { NodeProps } from '@xyflow/react'
import { NodeShell } from './NodeShell'
import type { ArchNode } from '../../api/adapter'

export function ExternalApiNode(props: NodeProps<ArchNode>) {
  return <NodeShell {...props} label="External API" color="#ec4899" />
}
