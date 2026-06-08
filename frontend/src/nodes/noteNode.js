import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || '');

  return (
    <BaseNode
      id={id}
      title="Note"
      icon="✎"
      accentColor="#6B7280"
      inputs={[]}
      outputs={[]}
      style={{ minWidth: 200, maxWidth: 300 }}
    >
      <textarea
        className="node-textarea nodrag"
        placeholder="Add a note or comment..."
        value={note}
        onChange={e => setNote(e.target.value)}
        rows={3}
      />
    </BaseNode>
  );
};
