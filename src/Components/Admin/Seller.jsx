import { useState } from "react"
import clientApi from '../../../utils/client-api';
import Constant from '../constant/constant'
import { useUsers } from "../CustomHooks/UserUsers";

const Seller = () =>{

  const [name, setName] = useState('');

  

  const {data: users, error,isLoading} = useUsers();

  const addUser = ()=>{
    const newUser = {
      name,
      id: data.length + 1
    }

    setData([...data, newUser])
    setName('')
    clientApi.post('users').then((res)=>{
      setData([...data, res.data])
    }).catch (
      setError(err.message)
    )
  }

  const DeleteUser = (userId) =>{
    const Remove = users.filter((user, index)=> index !== userId);
    setData(Remove);
    
    clientApi.delete('users/$userId').then((res)=>{
      setData(res.data);
      console.log('user deleted');
    }).catch(
      console.log('Error deleting user')
    )
  }
  return(
    <>
     <h1>Welcome to Sellers page</h1>
     <input type="text" placeholder="Add User" value={name} onChange={(e)=> setName(e.target.value)} />
     <button onClick={addUser}>Add User</button>
     <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {error && <tr><td>{error.message}</td></tr>}
        {isLoading && <tr><td><Constant/></td></tr>}
        {
          users?.map((users, index)=> (
            <tr key={index}>
            <td>{users.name}</td>
            <td><button  style={{cursor: 'pointer'}} onClick={()=> DeleteUser(index)}>Delete</button></td>
            </tr>
          ))
        }
        
      </tbody>
     </table>
    </>
  )
}
export default Seller

