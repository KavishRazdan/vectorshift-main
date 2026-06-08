import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const APINode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || '');
  const [method, setMethod] = useState(data?.method || 'GET');

  return (
    <BaseNode
      id={id}
      title="API Call"
      icon="↗"
      accentColor="#EC4899"
      inputs={[{ id: 'body', label: 'Body' }]}
      outputs={[{ id: 'response', label: 'Response' }]}
      style={{ minWidth: 260 }}
    >
      <div className="node-field">
        <label className="node-label">Method</label>
        <select className="node-select nodrag" value={method} onChange={e => setMethod(e.target.value)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
          <option value="PATCH">PATCH</option>
        </select>
      </div>
      <div className="node-field">
        <label className="node-label">URL</label>
        <input
          className="node-input nodrag"
          type="text"
          placeholder="https://api.example.com/endpoint"
          value={url}
          onChange={e => setUrl(e.target.value)}
        />
      </div>
    </BaseNode>
  );
};
