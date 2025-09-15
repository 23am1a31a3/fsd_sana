import React, {useState} from "react";
function buttonclick(){
    const[message,setmessage]=useState("click a button")
    const hievent=() => {setmessage("hi button clicked")}
    return(
        <>
        <div>
        <h1>button click events</h1>
        </div>
        </>
    )
}
export default buttonclick
