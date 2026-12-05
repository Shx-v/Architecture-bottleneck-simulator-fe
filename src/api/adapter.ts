import type { Edge, Node } from '@xyflow/react'
import type { ComponentType, EdgeConfig, NodeConfig, SimulateRequest, TrafficConfig } from './types'

// The shape each React Flow node/edge's `data` carries in this app. React
// Flow nodes also carry position/selected/etc, which the backend has no use
// for and must never be sent.
export interface ArchNodeData extends Record<string, unknown> {
  componentType: ComponentType
  name: string
  config: Record<string, number>
}

export interface ArchEdgeData extends Record<string, unknown> {
  weight: number
}

export type ArchNode = Node<ArchNodeData>
export type ArchEdge = Edge<ArchEdgeData>

// toSimulateRequest strips every React-Flow-only field (position, selected,
// style, ...) and serializes only what the backend's schema expects. This
// is the single place a bug would silently corrupt every simulation run,
// so it's covered by its own unit tests.
export function toSimulateRequest(
  nodes: ArchNode[],
  edges: ArchEdge[],
  entryNodeId: string,
  traffic: TrafficConfig,
): SimulateRequest {
  const nodeConfigs: NodeConfig[] = nodes.map((n) => ({
    id: n.id,
    type: n.data.componentType,
    name: n.data.name,
    config: n.data.config,
  }))

  const edgeConfigs: EdgeConfig[] = edges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    weight: e.data?.weight,
  }))

  return {
    architecture: { nodes: nodeConfigs, edges: edgeConfigs },
    entry_node_id: entryNodeId,
    traffic,
  }
}

// inferEntryNodeId mirrors the backend's own inference rule client-side, so
// the UI can show which node is the entry point (or flag ambiguity) before
// ever calling the API: the unique node with no incoming edges.
export function inferEntryNodeId(nodes: ArchNode[], edges: ArchEdge[]): string | null {
  const hasIncoming = new Set(edges.map((e) => e.target))
  const candidates = nodes.filter((n) => !hasIncoming.has(n.id)).map((n) => n.id)
  return candidates.length === 1 ? candidates[0] : null
}
