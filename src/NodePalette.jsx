import { useDrag } from 'react-dnd';
import { getEmptyImage } from 'react-dnd-html5-backend';
import { useEffect } from 'react';

function DraggableNode({ type, label }) {
  const [{ isDragging }, drag, preview] = useDrag(() => ({
    type: 'node',
    item: { type, label },
    collect: (monitor) => ({ isDragging: !!monitor.isDragging() }),
  }));

  useEffect(() => { preview(getEmptyImage()); }, [preview]);

  return (
    <div
      ref={drag}
      style={{
        margin: 8,
        padding: '8px 16px',
        border: '1px solid #ddd',
        borderRadius: 4,
        cursor: 'grab',
        opacity: isDragging ? 0.5 : 1,
        background: type === 'trigger' ? '#f6ffed' : '#e6f7ff',
        borderColor: type === 'trigger' ? '#52c41a' : '#1890ff',
      }}
    >
      {label}
    </div>
  );
}

export default function NodePalette() {
  return (
    <aside style={{ width: 200, borderRight: '1px solid #ddd', padding: 16 }}>
      <h4>Drag a node</h4>
      <DraggableNode type="trigger" label="Trigger" />
      <DraggableNode type="action"  label="Action" />
      <DraggableNode type="agent" label="Agent"/>
      <DraggableNode type="request" label="Request" />
    </aside>
  );
}