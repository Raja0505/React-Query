import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {useTodoList} from '../CustomHooks/UserUsers'
import Constant from '../constant/constant'

const Sales = () => {
  const Navigate = useNavigate()
  function back(){
    Navigate('/admin')
  }

  const [userId, setUserId] = useState(null);
  console.log(userId);

  const {data: todoList, error, isLoading} = useTodoList(userId);

  // console.log(todoList);


  return (
    <>
    <h1>Welcome to Sales Page</h1>
    <select style={{width: "100px", padding:"5px", background:"burlywood"}} onChange={(e)=> setUserId(parseInt(e.target.value)) }>
      <option value="">Select</option>
      <option value="1">User 1</option>
      <option value="2">User 2</option>
      <option value="3">User 3</option>
      <option value="4">User 4</option>
    </select>
    <table border="1px solid #333">
      <thead style={{background:"#96D4D4"}}>
        <tr>
          <th>S.No</th>
          <th>Todo List</th>
          <th>Task Update</th>
        </tr>
      </thead>
      <tbody>
        {isLoading && <tr><td colSpan={3}>{<Constant/>}</td></tr>}
        {error && <tr><td colSpan={3}>{error.message}</td></tr>}
        {todoList?.map((todo, index) => (
          <tr key={todo.id}>
            <td>{index + 1}</td>
            <td>Name: {todo.title}</td>
            <td>Completed: {todo.completed ? 'Yes' : 'No'}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <button style={{cursor: "pointer"}} onClick={back} >Back</button>
    </>
  )
}

export default Sales

