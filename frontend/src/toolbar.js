import { DraggableNode } from "./draggableNode";

const NODE_TYPES = [
  { type: "customInput", label: "Input", color: "#10B981" },
  { type: "customOutput", label: "Output", color: "#F59E0B" },
  { type: "llm", label: "LLM", color: "#8B5CF6" },
  { type: "text", label: "Text", color: "#3B82F6" },
  { type: "filter", label: "Filter", color: "#EF4444" },
  { type: "transform", label: "Transform", color: "#14B8A6" },
  { type: "api", label: "API Call", color: "#EC4899" },
  { type: "merge", label: "Merge", color: "#F97316" },
  { type: "note", label: "Note", color: "#9c968e" },
];

export const PipelineToolbar = () => (
  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-4 sm:px-5 py-2 sm:py-2.5 bg-net-surface border-b border-net-border flex-shrink-0 z-10 relative pointer-events-auto">
    {/* Brand */}
    <div className="flex items-center justify-between sm:justify-start gap-3 flex-shrink-0 w-full sm:w-auto">
      <div className="flex flex-col leading-none select-none">
        <span className="text-[16px] sm:text-[18px] font-semibold text-net-text whitespace-nowrap tracking-[-0.015em] leading-none">
          Vector
          <em className="not-italic font-normal text-[#5B4824]">Shift</em>
        </span>
      </div>
    </div>

    {/* Divider */}
    <div className="hidden sm:block w-px h-7 bg-net-border flex-shrink-0" />

    {/* Node chips */}
    <div className="flex flex-nowrap sm:flex-wrap gap-1.5 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 flex-1 w-full scrollbar-none">
      {NODE_TYPES.map(({ type, label, color }) => (
        <DraggableNode key={type} type={type} label={label} color={color} />
      ))}
    </div>
  </div>
);
