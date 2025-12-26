import { useState } from "react";
function Form(){
    const [name, setName]=useState("");
    return(
        <>
        <input type="text" placeholder="enter name" onChange={(e) => setName(e.target.value)}
        />
        <hr />
        <input type="password" placeholder="enter number" />
        <hr />
        <input type="email" placeholder="email id" />
        <p>Your name:{name}</p>
        </>
    );
}
export default Form;