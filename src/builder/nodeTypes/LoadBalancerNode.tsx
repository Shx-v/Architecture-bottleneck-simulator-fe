import type { NodeProps } from '@xyflow/react'
import { NodeShell } from './NodeShell'
import type { ArchNode } from '../../api/adapter'

export function LoadBalancerNode(props: NodeProps<ArchNode>) {
  return <NodeShell {...props} label="Load Balancer" color="#5b8def" />
}
