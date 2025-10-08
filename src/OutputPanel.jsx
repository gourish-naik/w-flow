import { useEffect, useRef } from 'react';

export default function OutputPanel({ logs }) {
  const endRef = useRef(null);
  useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [logs]);

  return (
    <aside style={{ width: 500, borderLeft: '1px solid #ddd', padding: 12, overflowY: 'auto', background: '#fafafa' }}>
      <h4>Live output</h4>
      {logs.map((l, i) => (
        <div key={i} style={{ fontSize: 12, marginBottom: 6, fontFamily: 'monospace' }}>
          <strong>{l.node.id}</strong> ({l.node.type}) →{' '}
          <pre style={{ margin: 0, display: 'inline' }}>{JSON.stringify(l.result, null, 2)}</pre>
        </div>
      ))}
      <div ref={endRef} />
    </aside>
  );
}