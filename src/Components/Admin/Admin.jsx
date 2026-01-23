import { Link, Outlet, useLocation, Navigate} from "react-router-dom";

  const  Admin = () => {
  const location = useLocation();
  const isOnAdminHome = location.pathname === '/admin';
  const User = {role : "admin"}

  if(User.role !== "admin"){
    return <Navigate to='/'/>
  }
  
  return (
    <>
    {isOnAdminHome ? (
      <>
        <h1>You are on Admin Page</h1>
        <ul>
          <li><Link to="/admin/sales">Sales</Link></li>
          <li><Link to="/admin/seller">Seller</Link></li>
          <li><Link to="/admin/users">Users</Link></li>
        </ul>
      </>
    ) : (
      <Outlet/>
    )}
    </>
  )
}

export default Admin

