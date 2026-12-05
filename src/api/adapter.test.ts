import { describe, expect, it } from 'vitest'
import { inferEntryNodeId, toSimulateRequest, type ArchEdge, type ArchNode } from './adapter'
import type { TrafficConfig } from './types'

function node(id: string, componentType: ArchNode['data']['componentType'], config: Record<string, number> = {}): ArchNode {
  return {
    id,
    type: componentType,
    position: { x: 0, y: 0 },
    data: { componentType, name: id, config },
  }
}

function edge(id: string, source: string, target: string, weight?: number): ArchEdge {
  return { id, source, target, data: weight !== undefined ? { weight } : undefined }
}

const traffic: TrafficConfig = {
  pattern: 'constant',
  duration_seconds: 60,
  step_seconds: 1,
  params: { rps: 100 },
}

describe('toSimulateRequest', () => {
  it('strips React Flow-only fields and serializes only backend-relevant data', () => {
    const nodes = [node('lb-1', 'load_balancer', { max_throughput_rps: 1000 })]
    const edges: ArchEdge[] = []

    const req = toSimulateRequest(nodes, edges, 'lb-1', traffic)

    expect(req.architecture.nodes).toEqual([
      { id: 'lb-1', type: 'load_balancer', name: 'lb-1', config: { max_throughput_rps: 1000 } },
    ])
    expect(req.entry_node_id).toBe('lb-1')
    expect(req.traffic).toEqual(traffic)
    // position/selected/etc from the React Flow node must never leak through
    expect(req.architecture.nodes[0]).not.toHaveProperty('position')
  })

  it('carries edge weight through when present, and omits it when absent', () => {
    const nodes = [node('api-1', 'api_server'), node('cache-1', 'cache'), node('db-1', 'database')]
    const edges = [edge('e1', 'api-1', 'cache-1', 0.8), edge('e2', 'api-1', 'db-1')]

    const req = toSimulateRequest(nodes, edges, 'api-1', traffic)

    expect(req.architecture.edges).toEqual([
      { id: 'e1', source: 'api-1', target: 'cache-1', weight: 0.8 },
      { id: 'e2', source: 'api-1', target: 'db-1', weight: undefined },
    ])
  })
})

describe('inferEntryNodeId', () => {
  it('returns the unique node with no incoming edges', () => {
    const nodes = [node('lb-1', 'load_balancer'), node('api-1', 'api_server')]
    const edges = [edge('e1', 'lb-1', 'api-1')]

    expect(inferEntryNodeId(nodes, edges)).toBe('lb-1')
  })

  it('returns null when there are zero or multiple zero-indegree candidates', () => {
    const ambiguous = [node('a', 'load_balancer'), node('b', 'load_balancer'), node('c', 'database')]
    const ambiguousEdges = [edge('e1', 'a', 'c'), edge('e2', 'b', 'c')]
    expect(inferEntryNodeId(ambiguous, ambiguousEdges)).toBeNull()

    const cyclic = [node('a', 'cache'), node('b', 'database')]
    const cyclicEdges = [edge('e1', 'a', 'b'), edge('e2', 'b', 'a')]
    expect(inferEntryNodeId(cyclic, cyclicEdges)).toBeNull()
  })
})
