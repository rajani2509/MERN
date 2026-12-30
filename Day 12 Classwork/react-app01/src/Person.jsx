import RajaniImg from './assets/rajani.jpg'
import Course from './Course'

export default function Person(){
    const name = "Rajani"
    const age = 21
    const add = "Pune"
    const clg = "DKTE"
    return <div>
        <div>
            <img src={RajaniImg} width={120} />
            <h4>{name.toUpperCase()}</h4>
            Age:{age}<br/>
            Address: {add}<br/>
            College: {clg}
            <hr/>
            <Course title="MERN Full Stack" duration={80} fees={14000.0}/>
            <Course title="Java Full Stack" duration={120} fees={18000.0}/>
            <Course title="Agentic AI" duration={60} fees={12000.0}/>
            <Course title="Device Drivers" duration={150} fees={24000.0}/>
            <hr/>
        </div>
    </div>
}