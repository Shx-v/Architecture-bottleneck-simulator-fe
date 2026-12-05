import type { NodeProps } from '@xyflow/react'
import { NodeShell } from './NodeShell'
import type { ArchNode } from '../../api/adapter'

export function MessageQueueNode(props: NodeProps<ArchNode>) {
  return <NodeShell {...props} label="Message Queue" color="#6366f1" />
}
