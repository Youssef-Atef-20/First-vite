import {Link} from 'react-router-dom'


const Users = () => {

    const List = [
    { id : 1, name: "Youssef", age: 20 },
    { id : 2, name: "Atef", age: 21 },
    { id : 3, name: "Mohamed", age: 22 },
    { id : 4, name: "Ahmed", age: 23 },
    { id : 5, name: "Khaled", age: 24 },
    ];
  
    return (
        <>
         <h2>Welcome to Users Page</h2>
          <ul>
           {List.map((user)=>{
            return (
            <li key={user.id}>
                <h5>Name: {user.name} - Age: {user.age} <Link to={`/users/${user.id}`}>Details</Link></h5> 
            </li>
            )
           })}
        </ul>
        </>
       
    )    
}

export default Users;
