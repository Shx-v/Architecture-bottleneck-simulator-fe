import type { NodeProps } from '@xyflow/react'
import { NodeShell } from './NodeShell'
import type { ArchNode } from '../../api/adapter'

export function CacheNode(props: NodeProps<ArchNode>) {
  return <NodeShell {...props} label="Cache" color="#b366f0" />
}
