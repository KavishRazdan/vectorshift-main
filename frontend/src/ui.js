import { useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

import { InputNode }     from './nodes/inputNode';
import { OutputNode }    from './nodes/outputNode';
import { LLMNode }       from './nodes/llmNode';
import { TextNode }      from './nodes/textNode';
import { FilterNode }    from './nodes/filterNode';
import { TransformNode } from './nodes/transformNode';
import { APINode }       from './nodes/apiNode';
import { MergeNode }     from './nodes/mergeNode';
import { NoteNode }      from './nodes/noteNode';

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput:  InputNode,
  customOutput: OutputNode,
  llm:          LLMNode,
  text:         TextNode,
  filter:       FilterNode,
  transform:    TransformNode,
  api:          APINode,
  merge:        MergeNode,
  note:         NoteNode,
};

const selector = (state) => ({
  nodes:                state.nodes,
  edges:                state.edges,
  getNodeID:            state.getNodeID,
  addNode:              state.addNode,
  onNodesChange:        state.onNodesChange,
  onEdgesChange:        state.onEdgesChange,
  onConnect:            state.onConnect,
  setReactFlowInstance: state.setReactFlowInstance,
  reactFlowInstance:    state.reactFlowInstance,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    setReactFlowInstance,
    reactFlowInstance,
  } = useStore(selector, shallow);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const raw = event?.dataTransfer?.getData('application/reactflow');
      if (!raw) return;

      const { nodeType: type } = JSON.parse(raw);
      if (!type) return;

      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const nodeID = getNodeID(type);
      addNode({ id: nodeID, type, position, data: { id: nodeID, nodeType: type } });
    },
    [reactFlowInstance, getNodeID, addNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div className="flex-1 relative overflow-hidden min-h-0" ref={reactFlowWrapper} id="react-flow-wrapper">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        snapToGrid
        connectionLineType="smoothstep"
        fitView
      >
        <Background color="#c7c3bb" gap={gridSize} size={1} variant="dots" />
        <Controls />
        <MiniMap nodeColor="#d4d1ca" maskColor="rgba(250,248,237,0.75)" />
      </ReactFlow>
    </div>
  );
};
