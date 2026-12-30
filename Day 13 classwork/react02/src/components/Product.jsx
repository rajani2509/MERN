import { Children } from "react";


const Product = ({id,name,price,Children})=>{
    const divStyle = {border: "2px solid black",display:"inline-block",margin:"8px",padding:"8px"}
    return <div style={divStyle}>
        <h4>{name}</h4>
        <p style ={{fontWeight:"bold"}}>id:{id}</p>
        <p>pricr:Rs.{price}/-</p>
        <div>
            {Children}
        </div>

    </div>
}
export default Product


