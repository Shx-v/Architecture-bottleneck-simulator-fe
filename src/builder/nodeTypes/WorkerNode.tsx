import type { NodeProps } from '@xyflow/react'
import { NodeShell } from './NodeShell'
import type { ArchNode } from '../../api/adapter'

export function WorkerNode(props: NodeProps<ArchNode>) {
  return <NodeShell {...props} label="Worker" color="#14b8a6" />
}
