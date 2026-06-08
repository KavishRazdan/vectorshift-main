import { useStore } from './store';
import { PipelineToolbar } from './toolbar';
import { PipelineUI }      from './ui';
import { SubmitButton }    from './submit';

function App() {
  const touchDragNode = useStore(state => state.touchDragNode);

  return (
    <div className="flex flex-col h-screen bg-net-bg relative">
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />

      {/* Mobile Touch Drag Preview */}
      {touchDragNode && (
        <div
          className="fixed pointer-events-none z-[9999] flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-net-text bg-net-surface border border-[#5046E5] shadow-lg"
          style={{
            left: touchDragNode.x,
            top: touchDragNode.y,
            transform: 'translate(-50%, -120%) scale(1.05)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: touchDragNode.color }} />
          {touchDragNode.label}
        </div>
      )}
    </div>
  );
}

export default App;
