import {NavLink} from 'react-router-dom'

const NavBar = () => {

    return (
        <>

   


        <nav style={{display:"flex", gap:"10px", justifyContent:"center"}}>
            <NavLink to= {'/home'}>Home</NavLink>
            <NavLink to={'/about'}>About</NavLink>
            <NavLink to={'/login'}>Login</NavLink>
            <NavLink to={'/users'}>Users</NavLink>
            <NavLink to={'/dashboard'}>Dashboard</NavLink>
        </nav>
        </>
           
    )
}

export default NavBar