import Sidebar from "./components/Sidebar";
import Canvas from "./components/Droparea";
import PreviewForm from "./components/PreviewForm";
import useFormSchema from "./hooks/useFormSchema";
import AnimatedWrapper from "./extras/AnimatedWrapper";


export default function Builder(){
  const {fields, addField, removeField} = useFormSchema();

  return (
    <div style={{display:"flex", gap:20}}>
      <Sidebar addField={addField}/>

      <AnimatedWrapper>
        <Canvas fields={fields} removeField={removeField}/>

      </AnimatedWrapper>

      <PreviewForm fields={fields}/>
    </div>
  )
}