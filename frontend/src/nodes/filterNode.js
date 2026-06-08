import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || "");

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon="⚙"
      accentColor="#EF4444"
      inputs={[{ id: "input", label: "Input" }]}
      outputs={[
        { id: "true", label: "True" },
        { id: "false", label: "False" },
      ]}
    >
      <div className="node-field">
        <label className="node-label">Condition</label>
        <input
          className="node-input nodrag"
          type="text"
          placeholder="e.g. value > 10"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        />
      </div>
      <div className="flex justify-between text-[8px] font-semibold">
        <span style={{ color: "#10B981" }}>True ↗</span>
        <span style={{ color: "#EF4444" }}>False ↘</span>
      </div>
    </BaseNode>
  );
};
