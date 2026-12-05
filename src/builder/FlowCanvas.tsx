import { useCallback } from 'react'
import { Background, Controls, ReactFlow, useReactFlow } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { Box } from '@mui/material'
import { useArchitectureStore } from '../state/useArchitectureStore'
import { nodeTypeRegistry } from './nodeTypes/nodeTypeRegistry'
import type { ComponentType } from '../api/types'

export function FlowCanvas() {
  const nodes = useArchitectureStore((s) => s.nodes)
  const edges = useArchitectureStore((s) => s.edges)
  const onNodesChange = useArchitectureStore((s) => s.onNodesChange)
  const onEdgesChange = useArchitectureStore((s) => s.onEdgesChange)
  const connectNodes = useArchitectureStore((s) => s.connectNodes)
  const addNode = useArchitectureStore((s) => s.addNode)
  const selectNode = useArchitectureStore((s) => s.selectNode)
  const selectEdge = useArchitectureStore((s) => s.selectEdge)

  const { screenToFlowPosition } = useReactFlow()

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()
      const type = event.dataTransfer.getData('application/x-component-type') as ComponentType
      if (!type) return
      const position = screenToFlowPosition({ x: event.clientX, y: event.clientY })
      addNode(type, position)
    },
    [addNode, screenToFlowPosition],
  )

  return (
    <Box
      onDragOver={onDragOver}
      onDrop={onDrop}
      sx={{ flex: 1, m: 1, borderRadius: 1.5, overflow: 'hidden', border: 1, borderColor: 'divider' }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={connectNodes}
        nodeTypes={nodeTypeRegistry}
        onNodeClick={(_, node) => selectNode(node.id)}
        onEdgeClick={(_, edge) => selectEdge(edge.id)}
        onPaneClick={() => {
          selectNode(null)
          selectEdge(null)
        }}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </Box>
  )
}
