import type { Connection, EdgeChange, NodeChange } from '@xyflow/react'
import { applyEdgeChanges, applyNodeChanges } from '@xyflow/react'
import { create } from 'zustand'
import { ApiError, getComponents, simulate } from '../api/client'
import type { ArchEdge, ArchNode } from '../api/adapter'
import { inferEntryNodeId, toSimulateRequest } from '../api/adapter'
import type { ComponentMetadata, ComponentType, SimulationReport, TrafficConfig } from '../api/types'

export type RunStatus = 'idle' | 'loading' | 'done' | 'error'

interface ArchitectureState {
  // component metadata, fetched once from GET /api/components
  componentsMetadata: ComponentMetadata[]
  metadataLoaded: boolean

  // the graph
  nodes: ArchNode[]
  edges: ArchEdge[]
  selectedNodeId: string | null
  selectedEdgeId: string | null

  // traffic + run
  trafficConfig: TrafficConfig
  status: RunStatus
  error: string | null
  simulationResult: SimulationReport | null

  loadComponentsMetadata: () => Promise<void>
  onNodesChange: (changes: NodeChange<ArchNode>[]) => void
  onEdgesChange: (changes: EdgeChange<ArchEdge>[]) => void
  addNode: (type: ComponentType, position: { x: number; y: number }) => void
  connectNodes: (connection: Connection) => void
  updateNodeConfig: (nodeId: string, key: string, value: number) => void
  updateNodeName: (nodeId: string, name: string) => void
  updateEdgeWeight: (edgeId: string, weight: number) => void
  selectNode: (nodeId: string | null) => void
  selectEdge: (edgeId: string | null) => void
  setTrafficConfig: (traffic: TrafficConfig) => void
  entryNodeId: () => string | null
  runSimulation: () => Promise<void>
}

const defaultTrafficConfig: TrafficConfig = {
  pattern: 'constant',
  duration_seconds: 60,
  step_seconds: 1,
  params: { rps: 100 },
}

let nextNodeId = 1
let nextEdgeId = 1

export const useArchitectureStore = create<ArchitectureState>((set, get) => ({
  componentsMetadata: [],
  metadataLoaded: false,

  nodes: [],
  edges: [],
  selectedNodeId: null,
  selectedEdgeId: null,

  trafficConfig: defaultTrafficConfig,
  status: 'idle',
  error: null,
  simulationResult: null,

  loadComponentsMetadata: async () => {
    if (get().metadataLoaded) return
    const resp = await getComponents()
    set({ componentsMetadata: resp.components, metadataLoaded: true })
  },

  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) })
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) })
  },

  addNode: (type, position) => {
    const meta = get().componentsMetadata.find((m) => m.type === type)
    const config: Record<string, number> = {}
    for (const f of meta?.fields ?? []) config[f.key] = f.default

    const id = `${type}-${nextNodeId++}`
    const node: ArchNode = {
      id,
      type,
      position,
      data: { componentType: type, name: meta?.display_name ?? type, config },
    }
    set({ nodes: [...get().nodes, node] })
  },

  connectNodes: (connection) => {
    if (!connection.source || !connection.target) return
    const edge: ArchEdge = {
      id: `e-${nextEdgeId++}`,
      source: connection.source,
      target: connection.target,
      data: { weight: 1 },
    }
    set({ edges: [...get().edges, edge] })
  },

  updateNodeConfig: (nodeId, key, value) => {
    set({
      nodes: get().nodes.map((n) =>
        n.id === nodeId ? { ...n, data: { ...n.data, config: { ...n.data.config, [key]: value } } } : n,
      ),
    })
  },

  updateNodeName: (nodeId, name) => {
    set({
      nodes: get().nodes.map((n) => (n.id === nodeId ? { ...n, data: { ...n.data, name } } : n)),
    })
  },

  updateEdgeWeight: (edgeId, weight) => {
    set({
      edges: get().edges.map((e) => (e.id === edgeId ? { ...e, data: { ...e.data, weight } } : e)),
    })
  },

  selectNode: (nodeId) => set({ selectedNodeId: nodeId, selectedEdgeId: null }),
  selectEdge: (edgeId) => set({ selectedEdgeId: edgeId, selectedNodeId: null }),

  setTrafficConfig: (traffic) => set({ trafficConfig: traffic }),

  entryNodeId: () => inferEntryNodeId(get().nodes, get().edges),

  runSimulation: async () => {
    const entryId = get().entryNodeId()
    if (!entryId) {
      set({ status: 'error', error: 'Could not determine a unique entry node. Make sure exactly one node has no incoming connections.' })
      return
    }

    set({ status: 'loading', error: null })
    try {
      const req = toSimulateRequest(get().nodes, get().edges, entryId, get().trafficConfig)
      const report = await simulate(req)
      set({ status: 'done', simulationResult: report })
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Simulation failed unexpectedly.'
      set({ status: 'error', error: message })
    }
  },
}))
