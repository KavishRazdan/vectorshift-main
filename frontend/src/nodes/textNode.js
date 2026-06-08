import { useState, useRef, useEffect } from 'react';
import { BaseNode } from './BaseNode';

const VAR_PATTERN = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

const extractVars = (text) => {
  const matches = [...text.matchAll(VAR_PATTERN)];
  return [...new Set(matches.map(m => m[1]))];
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = el.scrollHeight + 'px';
    }
  }, [currText]);

  const vars = extractVars(currText);
  const lines = currText.split('\n');
  const longestLine = Math.max(...lines.map(l => l.length), 15);
  const nodeWidth = Math.max(220, longestLine * 7 + 60);

  return (
    <BaseNode
      id={id}
      title="Text"
      icon="T"
      accentColor="#3B82F6"
      inputs={vars.map(v => ({ id: v, label: v }))}
      outputs={[{ id: 'output', label: 'Output' }]}
      style={{ width: nodeWidth }}
    >
      <div className="node-field">
        <label className="node-label">Text</label>
        <textarea
          ref={textareaRef}
          className="node-textarea nodrag"
          value={currText}
          onChange={e => setCurrText(e.target.value)}
          rows={1}
          style={{ overflow: 'hidden', resize: 'none' }}
        />
      </div>
      {vars.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {vars.map(v => (
            <span key={v} className="var-chip">{`{{${v}}}`}</span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};
