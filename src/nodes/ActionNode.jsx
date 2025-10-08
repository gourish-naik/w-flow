import {
    ReactFlow,
    Background,
    Controls,
    Handle,
    Position,
  } from '@xyflow/react';

export default function ActionNode({ data }) {
    return (
      <div style={{
        padding: '10px 20px',
        border: '2px solid #1890ff',
        borderRadius: 6,
        background: '#e6f7ff'
      }}>
        <Handle type="target" position={Position.Left}  id="b" />
        <strong>Action</strong>
        <div style={{ fontSize: 12, marginTop: 4 }}>{data.label}</div>
        <Handle type="source" position={Position.Right}  id="a"/>   {/* ← add id */}
      </div>
    );
  }