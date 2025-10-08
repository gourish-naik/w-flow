import { useRef } from 'react';

export default function Toolbar({ nodes, edges, onLoad, onRun, setShowEnv }) {
  const fileInput = useRef(null);

  const exportFlow = () => {
    const blob = new Blob([JSON.stringify({ nodes, edges }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'flow.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importFlow = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const { nodes, edges } = JSON.parse(evt.target.result);
        onLoad(nodes, edges);
      // eslint-disable-next-line no-unused-vars
      } catch (err) {
        alert('Invalid file');
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // reset so same file can be re-loaded
  };

  return (
    <div style={{ padding: 8, borderBottom: '1px solid #ddd', display: 'flex', gap: 8 }}>
      <button onClick={exportFlow}>Export JSON</button>
      <button onClick={() => fileInput.current.click()}>Import JSON</button>
      <button onClick={onRun}>Run Flow</button>
      <button onClick={() => setShowEnv(v => !v)}>🔑 Env</button>
      <input
        ref={fileInput}
        type="file"
        accept=".json"
        onChange={importFlow}
        style={{ display: 'none' }}
      />
    </div>
  );
}