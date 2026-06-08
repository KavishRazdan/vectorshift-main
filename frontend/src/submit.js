import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState({ num_nodes: 0, num_edges: 0, is_dag: true });

  const handleSubmit = async () => {
    const num_nodes = nodes.length;
    const num_edges = edges.length;

    // Cycle detection to verify if the graph is a Directed Acyclic Graph (DAG)
    const checkIsDAG = (nodesList, edgesList) => {
      const adj = {};
      nodesList.forEach(node => {
        adj[node.id] = [];
      });
      edgesList.forEach(edge => {
        if (adj[edge.source]) {
          adj[edge.source].push(edge.target);
        }
      });

      const visited = {}; // 'visiting' or 'visited'

      const hasCycle = (nodeId) => {
        visited[nodeId] = 'visiting';
        const neighbors = adj[nodeId] || [];
        for (const neighbor of neighbors) {
          if (visited[neighbor] === 'visiting') {
            return true;
          }
          if (!visited[neighbor]) {
            if (hasCycle(neighbor)) return true;
          }
        }
        visited[nodeId] = 'visited';
        return false;
      };

      for (const node of nodesList) {
        if (!visited[node.id]) {
          if (hasCycle(node.id)) return false;
        }
      }
      return true;
    };

    const is_dag = checkIsDAG(nodes, edges);
    setModalData({ num_nodes, num_edges, is_dag });
    setShowModal(true);
  };

  return (
    <>
      <div className="flex items-center justify-center gap-3 sm:gap-4 px-4 sm:px-5 py-2.5 sm:py-3 bg-net-surface border-t border-net-border flex-shrink-0 z-10 relative pointer-events-auto">
        <button
          className="font-semibold px-5 sm:px-7 py-1.5 sm:py-2 rounded-lg text-[12px] sm:text-[13px] text-white transition-all
                     duration-150 hover:-translate-y-[1px] cursor-pointer tracking-tight
                     bg-net-text shadow-btn"
          onClick={handleSubmit}
        >
          Run Pipeline
        </button>
        <span className="text-[10px] sm:text-[11px] text-net-dim font-medium">
          {nodes.length} node{nodes.length !== 1 ? 's' : ''} · {edges.length} edge{edges.length !== 1 ? 's' : ''}
        </span>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-net-surface border border-net-border rounded-2xl w-full max-w-md shadow-2xl p-6 relative flex flex-col items-center text-center animate-slide-up">
            {/* Header / Icon */}
            <div className="mb-4">
              {modalData.is_dag ? (
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-500 shadow-sm">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              ) : (
                <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500 shadow-sm">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
              )}
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-net-text tracking-tight mb-1">
              Pipeline Analysis
            </h3>
            <p className="text-xs text-net-muted mb-6">
              Review your graph layout and topology
            </p>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 w-full mb-6">
              <div className="bg-net-bg border border-net-border/60 rounded-xl p-4 flex flex-col items-center">
                <span className="text-[10px] uppercase tracking-wider text-net-dim font-bold mb-1">Nodes</span>
                <span className="text-2xl font-extrabold text-net-text">{modalData.num_nodes}</span>
              </div>
              <div className="bg-net-bg border border-net-border/60 rounded-xl p-4 flex flex-col items-center">
                <span className="text-[10px] uppercase tracking-wider text-net-dim font-bold mb-1">Edges</span>
                <span className="text-2xl font-extrabold text-net-text">{modalData.num_edges}</span>
              </div>
            </div>

            {/* DAG Status Banner */}
            <div className={`w-full py-3 px-4 rounded-xl border mb-6 flex items-center justify-between text-left ${
              modalData.is_dag 
                ? 'bg-emerald-50/50 border-emerald-100 text-emerald-800' 
                : 'bg-amber-50/50 border-amber-100 text-amber-800'
            }`}>
              <div className="flex flex-col">
                <span className="text-xs font-bold tracking-tight">
                  {modalData.is_dag ? 'Valid DAG Structure' : 'Cycle Detected'}
                </span>
                <span className="text-[10px] opacity-90 mt-0.5">
                  {modalData.is_dag 
                    ? 'The pipeline can be executed sequentially.' 
                    : 'The pipeline contains cyclic loops, which are not supported.'}
                </span>
              </div>
              <span className="text-lg">
                {modalData.is_dag ? '✓' : '✗'}
              </span>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="w-full font-semibold py-2.5 rounded-xl text-xs text-white transition-all
                         duration-150 hover:-translate-y-[1px] cursor-pointer tracking-tight
                         bg-net-text shadow-btn hover:bg-black"
            >
              Back to Editor
            </button>
          </div>
        </div>
      )}
    </>
  );
};
