import "./Quantity.css";
import { useState } from "react";


function Quantity()
{
    const[count,setCount]=useState(0);
    function incCount()
    {
      setCount(count+1);
    }
    function decCount()
    {
        setCount(count-1);
        if(count<=0)
        {
            setCount(0);
        }
    }
    return(
        <>
        <div className="mainDiv">
            <h2 className="heading">Quantity</h2>
            <div className="btncontainer">
                   <div ><button className="btn1" onClick={incCount}>+</button></div>
                   <br />
                   <div className="showcount">Count:{count}</div>
                   <br />
                   <div ><button className="btn3" onClick={decCount}>-</button></div>
            </div>
        </div>
        </>
    )
    
}

export default Quantity