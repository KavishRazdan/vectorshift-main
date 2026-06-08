import { useStore } from './store';

export const DraggableNode = ({ type, label, color = '#5046E5' }) => {
  const setTouchDragNode = useStore(state => state.setTouchDragNode);
  const reactFlowInstance = useStore(state => state.reactFlowInstance);
  const addNode = useStore(state => state.addNode);
  const getNodeID = useStore(state => state.getNodeID);

  const onDragStart = (event, nodeType) => {
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType }));
    event.dataTransfer.effectAllowed = 'move';
  };

  const onTouchStart = (event) => {
    const touch = event.touches[0];
    setTouchDragNode({
      type,
      label,
      color,
      x: touch.clientX,
      y: touch.clientY,
    });
  };

  const onTouchMove = (event) => {
    const touch = event.touches[0];
    setTouchDragNode({
      type,
      label,
      color,
      x: touch.clientX,
      y: touch.clientY,
    });
  };

  const onTouchEnd = (event) => {
    const touch = event.changedTouches[0];
    const clientX = touch.clientX;
    const clientY = touch.clientY;

    const wrapper = document.getElementById('react-flow-wrapper');
    if (wrapper && reactFlowInstance) {
      const bounds = wrapper.getBoundingClientRect();
      if (
        clientX >= bounds.left &&
        clientX <= bounds.right &&
        clientY >= bounds.top &&
        clientY <= bounds.bottom
      ) {
        const position = reactFlowInstance.project({
          x: clientX - bounds.left,
          y: clientY - bounds.top,
        });

        const nodeID = getNodeID(type);
        addNode({ id: nodeID, type, position, data: { id: nodeID, nodeType: type } });
      }
    }

    setTouchDragNode(null);
  };

  return (
    <div
      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium
                 text-net-muted bg-net-surface border border-net-border
                 cursor-grab hover:-translate-y-[1px] hover:shadow-sm hover:text-net-text
                 hover:border-[#c0bcb4] transition-all duration-150 pointer-events-auto
                 select-none touch-none"
      onDragStart={e => onDragStart(e, type)}
      onDragEnd={e => (e.target.style.cursor = 'grab')}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      draggable
    >
      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
      {label}
    </div>
  );
};
