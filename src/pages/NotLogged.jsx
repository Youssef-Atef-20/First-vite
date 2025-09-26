import { Link } from 'react-router-dom'
const NotLogged = () => {
    return (
    <h2>
      There is Nothing Here Please Return to <Link to="/login">Login</Link> Page 
    </h2>
    )    
}


export default NotLogged;