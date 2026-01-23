import React, { useState } from 'react'
import {usePaginationTodo} from '../CustomHooks/UserUsers'
import Constant from '../constant/constant'

const InfiniteScroll = () => {
//   const Navigate = useNavigate()

  const [page, setPage] = useState(1);
  const pageSize = 10;
  const pageData = 200;
  const totalPages = Math.ceil(pageData / pageSize);

  const {data: todoList, error, isLoading} = usePaginationTodo({page, pageSize});

  // console.log(todoList);


  return (
    <>
    <h1>Welcome to Users Page</h1>
    <table border="1px solid #333">
      <thead style={{background:"#96D4D4"}}>
        <tr>
          <th>S.No</th>
          <th>Todo List</th>
          <th>Task Update</th>
        </tr>
      </thead>
      <tbody>
        {isLoading && (
          <tr>
            <td colSpan={3}><Constant/></td>
          </tr>
        )}
        {error && (
          <tr>
            <td colSpan={3}>{error.message}</td>
          </tr>
        )}
        {todoList?.map((todo, index) => (
          <tr key={todo.id}>
            <td>{(page - 1) * pageSize + index + 1}</td>
            <td>Name: {todo.title}</td>
            <td>Completed: {todo.completed ? 'Yes' : 'No'}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <button disabled={page === 1} onClick={()=> setPage(page - 1)}>Previous</button>
    <button disabled={page === totalPages} onClick={()=> setPage(page + 1)}>Next</button>
    {Array.from({length: totalPages}, (_, i)=>(
      <button key={i + 1} onClick={()=> setPage(i + 1)} style={{fontWeight: page === i + 1 ? "bold" : 'normal'}}>
         {i+1}
      </button>
    ))}
    </>
  )
}

export default InfiniteScroll

