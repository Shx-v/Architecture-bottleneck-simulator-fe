// Mirrors the Go backend's JSON DTOs (see backend/internal/api/dto.go and
// backend/internal/reporting/report.go). Kept hand-in-sync since both sides
// are small and this is the one seam between frontend and backend.

export type ComponentType =
  | 'load_balancer'
  | 'api_server'
  | 'database'
  | 'cache'
  | 'message_queue'
  | 'external_api'
  | 'worker'

export interface FieldSpec {
  key: string
  label: string
  input: 'number'
  min: number
  max: number
  default: number
}

export interface ComponentMetadata {
  type: ComponentType
  display_name: string
  description: string
  fields: FieldSpec[]
}

export interface ComponentsResponse {
  components: ComponentMetadata[]
}

export interface NodeConfig {
  id: string
  type: ComponentType
  name: string
  config: Record<string, number>
}

export interface EdgeConfig {
  id: string
  source: string
  target: string
  weight?: number
}

export type TrafficPattern = 'constant' | 'ramp_up' | 'spike'

export interface TrafficParams {
  rps?: number
  start_rps?: number
  end_rps?: number
  baseline_rps?: number
  spike_rps?: number
  spike_start_second?: number
  spike_end_second?: number
}

export interface TrafficConfig {
  pattern: TrafficPattern
  duration_seconds: number
  step_seconds: number
  params: TrafficParams
}

export interface SimulateRequest {
  architecture: {
    nodes: NodeConfig[]
    edges: EdgeConfig[]
  }
  entry_node_id: string
  traffic: TrafficConfig
}

export interface NodeStepStats {
  arrival_rps: number
  utilization: number
  latency_ms: number
  saturated: boolean
}

export interface TimeseriesPoint {
  second: number
  offered_rps: number
  achieved_rps: number
  end_to_end_latency_ms: number
  nodes: Record<string, NodeStepStats>
}

export interface Summary {
  overall_throughput_rps: number
  latency_ms_p50: number
  latency_ms_p95: number
  max_latency_ms: number
  duration_seconds: number
}

export interface RankedNode {
  node_id: string
  peak_utilization: number
}

export interface Bottleneck {
  bottleneck_node_id: string
  bottleneck_node_name: string
  severity: 'saturated' | 'near_capacity' | 'healthy'
  peak_utilization: number
  first_saturated_at_rps: number
  first_saturated_at_second: number
  reason: string
  suggestions: string[]
  ranked_nodes: RankedNode[]
}

export interface SimulationReport {
  summary: Summary
  timeseries: TimeseriesPoint[]
  bottleneck: Bottleneck
  warnings: string[] | null
}

export interface ApiErrorResponse {
  error: string
}
