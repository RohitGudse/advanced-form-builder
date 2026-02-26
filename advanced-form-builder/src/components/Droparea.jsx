import FieldRenderer from "./FieldRenderer";
import EmptyState from "../extras/EmptyState";

export default function Canvas({ fields, removeField }) {
  if(!fields.length) return <EmptyState/>;

  return (
    <div className="canvas">
      {fields.map(field => (
        <FieldRenderer
          key={field.id}
          field={field}
          removeField={removeField}
        />
      ))}
    </div>
  );
}