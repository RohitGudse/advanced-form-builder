export default function ValidationBuilder({field, updateField}){
    return(
        <div>
            <h4>Validation</h4>
            <button onClick={()=>updateField(field.id, {Required:true})}>
                Make Required
            </button>
        </div>
    )
}