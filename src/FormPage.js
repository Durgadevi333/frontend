import { useState } from "react"

function FormPage() {
    const [text, setText] = useState(" ")
    
    return (
        <div>
            <div>
                <input type="text" value={text} onChange={(event) => setText(event.target.value)} />
                <p>{text}</p>
            </div>
        </div>
    )

}
export default FormPage