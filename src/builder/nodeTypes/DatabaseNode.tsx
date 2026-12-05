import type { NodeProps } from '@xyflow/react'
import { NodeShell } from './NodeShell'
import type { ArchNode } from '../../api/adapter'

export function DatabaseNode(props: NodeProps<ArchNode>) {
  return <NodeShell {...props} label="Database" color="#f0a33c" />
}
