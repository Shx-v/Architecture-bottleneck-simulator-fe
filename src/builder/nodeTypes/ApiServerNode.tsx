import type { NodeProps } from '@xyflow/react'
import { NodeShell } from './NodeShell'
import type { ArchNode } from '../../api/adapter'

export function ApiServerNode(props: NodeProps<ArchNode>) {
  return <NodeShell {...props} label="API Server" color="#4caf50" />
}
