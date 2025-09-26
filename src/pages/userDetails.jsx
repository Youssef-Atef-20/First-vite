import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

const UserDetails = () => {
    const [x, add] = useState(0);
    const { id, } = useParams()
    const navigate = useNavigate();
    if (x > 1){
        navigate("/home")
    }
    return (
        <div>
            <p>User ID: {id} </p>
        <button onClick= {() => add( x+1)}  >Add</button>
        <p>{x}</p>
        </div>
    )
}

export default UserDetails;
