import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const MergeNode = ({ id, data }) => {
  const [separator, setSeparator] = useState(data?.separator || ", ");

  return (
    <BaseNode
      id={id}
      title="Merge"
      icon="⊕"
      accentColor="#F97316"
      inputs={[
        { id: "input1", label: "Input 1" },
        { id: "input2", label: "Input 2" },
      ]}
      outputs={[{ id: "merged", label: "Merged" }]}
    >
      <div className="node-field">
        <label className="node-label">Separator</label>
        <input
          className="node-input nodrag"
          type="text"
          value={separator}
          onChange={(e) => setSeparator(e.target.value)}
        />
      </div>
    </BaseNode>
  );
};
