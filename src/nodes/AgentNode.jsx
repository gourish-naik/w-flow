import { useState } from 'react';
import { Handle, Position } from '@xyflow/react';

export default function AgentNode({ data }) {
  const [code, setCode] = useState(data.code || '// return transformed data\nreturn data;');

  return (
    <div style={{ padding: 10, border: '2px solid #faad14', borderRadius: 6, background: '#fffbe6', width: 260 }}>
      <Handle type="target" position={Position.Left}  id="b"/>
      <strong>Agent (JS)</strong>
      <textarea
        style={{ width: '100%', fontSize: 12, fontFamily: 'monospace' }}
        rows={4}
        value={code}
        onChange={(e) => {
          setCode(e.target.value);
          data.code = e.target.value;
        }}
      />
      <Handle type="source" position={Position.Right} id="a"/>
    </div>
  );
}