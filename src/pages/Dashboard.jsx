import {Outlet, Link} from 'react-router-dom'
const Dashboard = () => {
    const handlelogout = () => {
        localStorage.removeItem("isAuth");
        window.location.href = "./login"
    }
    return (
        <>
        <div style={{display:"flex", justifyContent:"center", gap: "10px", alignItems:'center', flexDirection:'column', marginTop:"10px"}}><Link to={"profile"}>Profile</Link>
        <Link to={"settings"}>Settings</Link>
        <Link to={"target"}>Target</Link>
        <Link to={"post"}>Post</Link>
        <button onClick={handlelogout}>Log Out</button>
        <Outlet />
        </div>
        <h2>Welcome to Dashboard</h2>
        
        </>
    )
}

export default Dashboard;
