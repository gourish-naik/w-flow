import { useState } from 'react';
import { Handle, Position } from '@xyflow/react';

export default function RequestNode({ data }) {
  const [url, setUrl]       = useState(data.url || 'https://api.quotable.io/random');
  const [method, setMethod] = useState(data.method || 'GET');
  const [body, setBody]     = useState(data.body || '');

  return (
    <div style={{ padding: 10, border: '2px solid #722ed1', borderRadius: 6, background: '#f9f0ff', width: 300 }}>
      <Handle type="target" position={Position.Left} />
      <strong>HTTP Request</strong>
      <div style={{ marginTop: 6, fontSize: 12 }}>
        <label>URL:  </label>
        <input
          style={{ width: '100%' }}
          value={url}
          onChange={(e) => { setUrl(e.target.value); data.url = e.target.value; }}
        />
        <label>Method: </label>
        <select
          value={method}
          onChange={(e) => { setMethod(e.target.value); data.method = e.target.value; }}
        >
          <option>GET</option><option>POST</option><option>PUT</option><option>PATCH</option><option>DELETE</option>
        </select>
        <label>Body (JSON): </label>
        <textarea
          style={{ width: '100%', fontFamily: 'monospace', fontSize: 11 }}
          rows={3}
          value={body}
          onChange={(e) => { setBody(e.target.value); data.body = e.target.value; }}
        />
      </div>
      <Handle type="source" position={Position.Right} id="a" />
    </div>
  );
}