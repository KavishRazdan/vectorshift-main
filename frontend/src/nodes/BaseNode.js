import { Handle, Position } from "reactflow";

export const BaseNode = ({
  id,
  title,
  icon,
  accentColor = "#00C7B7",
  inputs = [],
  outputs = [],
  children,
  style = {},
}) => {
  return (
    <div
      className="base-node-wrapper"
      style={{ "--accent": accentColor, ...style }}
    >
      {inputs.map((input, i) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{
            top: `${((i + 1) / (inputs.length + 1)) * 100}%`,
            ...input.style,
          }}
          title={input.label || input.id}
        />
      ))}

      <div className="node-header">
        {icon && <span className="node-icon">{icon}</span>}
        <span className="node-title">{title}</span>
      </div>

      <div className="node-body">{children}</div>

      {outputs.map((output, i) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{
            top: `${((i + 1) / (outputs.length + 1)) * 100}%`,
            ...output.style,
          }}
          title={output.label || output.id}
        />
      ))}
    </div>
  );
};
