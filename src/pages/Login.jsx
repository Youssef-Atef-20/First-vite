import {useNavigate} from 'react-router-dom'


const Login = () => {
const navigate = useNavigate()


function handle(e) {
    e.preventDefault()
    localStorage.setItem('isAuth', true)
    navigate('/home')
}

    return (
        <>
    <div style={{display:'flex', flexDirection:'column', justifyContent:'center', marginTop:"10px"}}>
       <form onSubmit={handle}>
        <h3>Login Page</h3>
        <button type='submit'>Submit</button>
       </form>
        

    </div>
        

        </>
    )
    
}

export default Login;