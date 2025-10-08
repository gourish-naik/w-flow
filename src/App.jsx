import { useState, useCallback } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useDrop } from 'react-dnd';
import {
  ReactFlow,
  Background,
  Controls,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { executeFlow } from './runFlow';
import Toolbar from './Toolbar';
import TriggerNode from './nodes/TriggerNode';
import ActionNode from './nodes/ActionNode';
import AgentNode from './nodes/AgentNode';
import OutputPanel from './OutputPanel';
import NodePalette from './NodePalette';
import RequestNode from './RequestNode';
import EnvPanel from './EnvPanel';
import './index.css';

const nodeTypes = { 
  trigger: TriggerNode,
  action: ActionNode,
  agent: AgentNode,
  request: RequestNode,
};

/* ---------- ID generator ---------- */
let id = 1;
const getId = () => `${id++}`;

/* ---------- Canvas wrapper (needs useDrop) ---------- */
function Canvas(props) {
  const { setNodes } = props;
  const [, drop] = useDrop({
    accept: 'node',
    drop: (item, monitor) => {
      const offset = monitor.getClientOffset();
      if (!offset) return;
      const rect = document.querySelector('.react-flow').getBoundingClientRect();
      const newNode = {
        id: getId(),
        type: item.type,
        position: { x: offset.x - rect.left, y: offset.y - rect.top },
        data: { label: item.label, code: '// return data;\nreturn data;' },
      };
      setNodes((ns) => [...ns, newNode]);
    },
  });
  return (
    <div ref={drop} className="react-flow" style={{ flex: 1 }}>
      <ReactFlow {...props} nodeTypes={nodeTypes} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

/* ---------- MAIN APP ---------- */
export default function App() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [logs, setLogs] = useState([]);
  const [env, setEnv] = useState({});
  const [showEnv, setShowEnv] = useState(false);

  const onNodesChange = useCallback((chs) => setNodes((n) => applyNodeChanges(chs, n)), []);
  const onEdgesChange = useCallback((chs) => setEdges((e) => applyEdgeChanges(chs, e)), []);
  const onConnect     = useCallback((p)   => setEdges((e) => addEdge(p, e)), []);
  const runFlow = async () => {
    setLogs([]);
    await executeFlow(nodes, edges, env, (node, result) => {
      setLogs(prev => [...prev, { node, result }]);
    });
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <Toolbar nodes={nodes} edges={edges} onLoad={(n,e)=>{setNodes(n);setEdges(e)}} onRun={runFlow} setShowEnv={setShowEnv}/>
        <div style={{ display: 'flex', flex: 1, height: '100%', width: '100%' }}>
          <NodePalette />
          <Canvas
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            setNodes={setNodes}
          />
          <OutputPanel logs={logs} />
          <EnvPanel isOpen={showEnv} onClose={() => setShowEnv(false)} onChange={setEnv} />
        </div>
      </div>
    </DndProvider>
  );
}