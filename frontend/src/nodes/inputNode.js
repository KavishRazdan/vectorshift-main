import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Input"
      icon="→"
      accentColor="#10B981"
      inputs={[]}
      outputs={[{ id: 'value', label: 'Value' }]}
    >
      <div className="node-field">
        <label className="node-label">Name</label>
        <input className="node-input nodrag" type="text" value={currName}
          onChange={e => setCurrName(e.target.value)} />
      </div>
      <div className="node-field">
        <label className="node-label">Type</label>
        <select className="node-select nodrag" value={inputType}
          onChange={e => setInputType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
};
