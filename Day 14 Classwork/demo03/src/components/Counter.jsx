import { useState} from "react";

export default function Counter(){
    const [count ,setCount] = useState(0)

    const handleIncrClick = () =>{
        setCount(count+1)
    }

    const handleDecrClick = () =>{
        setCount(count-1)
    }

    const handleResetClick = () =>{
        setCount(0)
    }
    return <div>
        <h4>{count >= 0? "Positive": "Negative"} Count :{count}</h4>
        <button className="btn btn-primary m-1" onClick={handleIncrClick}>Increment</button>
        <button className="btn btn-danger m-1" onClick={handleDecrClick}>Decrement</button>
        {count != 0 && <button className="btn btn-success m-1" onClick={handleResetClick}>Reset</button>}
    </div>
}