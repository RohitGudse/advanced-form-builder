export default function TextField({field}){
    return(
        <div>
            <label>{field.label}</label>
            <input type="text" required={field.required}/>

        </div>
    );
    
}