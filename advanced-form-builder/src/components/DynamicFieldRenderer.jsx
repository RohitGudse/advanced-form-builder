import TextField from "./TextField";
import NumberField from "./NumberField";
import SelectField from "./SelectField";
import CheckboxField from "./CheckboxField";

export default function FieldRenderer({ field, removeField }) {
  const map = {
    text:<TextField field={field}/>,
    number:<NumberField field={field}/>,
    select:<SelectField field={field}/>,
    checkbox:<CheckboxField field={field}/>
  };

  return (
    <div className="field">
      {map[field.type]}
      <button onClick={()=>removeField(field.id)}>Delete</button>
    </div>
  );
}