import { keepPreviousData, useQuery } from "@tanstack/react-query";
import clientApi from "../../../utils/client-api";
const fetchUsers = () => clientApi.get('users').then(res => res.data);


export const useUsers = ()=>{
    return useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
      })
}
// Fetch Todo List

export const useTodoList = (userId) => {
  const params = {};

  if(userId){
    params.userId = userId;
  }
  const todoList =  () => clientApi.get(`todos`,{
    params
  }).then(res => res.data);
  return useQuery({
  queryKey: userId ? ['users' , userId, 'todos'] : ['todos'],
  queryFn: todoList
})
}

// Fetch todo list with pagination


export const usePaginationTodo = (query) => {

  const paginationTodoList =  () => clientApi.get('todos',{
    params:{
      _limit: query.pageSize,
      _start: (query.page - 1) * query.pageSize
    }
  })
  .then(res => res.data);
  return useQuery({
  queryKey: ['paginationTodo', query],
  queryFn: paginationTodoList,
  placeholderData: keepPreviousData,
  staleTime: 6 * 10 * 1000
})
}

// Infinite Scrolling

