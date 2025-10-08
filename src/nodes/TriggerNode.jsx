import {
    ReactFlow,
    Background,
    Controls,
    Handle,
    Position,
  } from '@xyflow/react';

export default function TriggerNode({ data }) {
    return (
      <div style={{ padding: '10px 20px', border: '2px solid #52c41a', borderRadius: 6, background: '#f6ffed' }}>
        <strong>Trigger</strong>
        <div style={{ fontSize: 12, marginTop: 4 }}>{data.label}</div>
        <Handle type="source" position={Position.Right}  id="a" />   {/* ← add id */}
      </div>
    );
  }