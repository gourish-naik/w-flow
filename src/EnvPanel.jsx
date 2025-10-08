import { useState, useEffect } from 'react';

const STORAGE_KEY = 'my-flow-env';

export default function EnvPanel({ isOpen, onClose, onChange }) {
  const [vars, setVars] = useState([{ key: '', value: '' }]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setVars(JSON.parse(raw));
    } catch { /* empty */ }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vars));
    const obj = vars.reduce((acc, { key, value }) => {
      if (key) acc[key] = value;
      return acc;
    }, {});
    onChange(obj);
  }, [vars]);

  const updateRow = (i, field, val) => {
    const copy = [...vars];
    copy[i][field] = val;
    setVars(copy);
  };
  const addRow = () => setVars([...vars, { key: '', value: '' }]);

  if (!isOpen) return null;

  return (
    <div style={{position: "absolute",background: "#ffefcf",border: "solid 1px gray",width: "500px",height: "auto",padding: "12px",borderRadius: "8px",transform: "translate(-50%,-50%)",top: "50%",left: "50%",}}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h4>Environment</h4>
        <button style={{all: "unset",height: "20px",width: "20px"}} onClick={onClose}>✕</button>
      </div>
      {vars.map((v, i) => (
        <div key={i} style={{ display: 'flex', gap: 4, marginBlock: "8px" }}>
          <input style={{width: "100%", height: "16px", borderRadius:"6px"}} placeholder="KEY"   value={v.key}   onChange={e => updateRow(i, 'key', e.target.value)} />
          <input style={{width: "100%", height: "16px", borderRadius:"6px"}} placeholder="VALUE" value={v.value} onChange={e => updateRow(i, 'value', e.target.value)} />
        </div>
      ))}
      <button style={{all: "unset",height: "20px",width: "50px", background:"#fff",borderRadius:"8px",textAlign:"center", padding:"8px 12px",marginBlockStart:"8px"}} onClick={addRow}>+ Add</button>
    </div>
  );
}