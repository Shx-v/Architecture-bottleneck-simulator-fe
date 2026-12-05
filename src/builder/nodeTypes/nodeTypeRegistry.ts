import type { NodeTypes } from '@xyflow/react'
import { LoadBalancerNode } from './LoadBalancerNode'
import { ApiServerNode } from './ApiServerNode'
import { DatabaseNode } from './DatabaseNode'
import { CacheNode } from './CacheNode'
import { MessageQueueNode } from './MessageQueueNode'
import { ExternalApiNode } from './ExternalApiNode'
import { WorkerNode } from './WorkerNode'

// Maps each component type to its React Flow node renderer. Registered on
// the <ReactFlow nodeTypes={...}> prop; node.type must match one of these
// keys exactly (same strings as ComponentType in api/types.ts).
export const nodeTypeRegistry: NodeTypes = {
  load_balancer: LoadBalancerNode,
  api_server: ApiServerNode,
  database: DatabaseNode,
  cache: CacheNode,
  message_queue: MessageQueueNode,
  external_api: ExternalApiNode,
  worker: WorkerNode,
}

export const nodeTypeColors: Record<string, string> = {
  load_balancer: '#5b8def',
  api_server: '#4caf50',
  database: '#f0a33c',
  cache: '#b366f0',
  message_queue: '#6366f1',
  external_api: '#ec4899',
  worker: '#14b8a6',
}
