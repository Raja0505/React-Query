import "./Navbar.css"
import { Link, useLocation ,NavLink} from 'react-router-dom'


const Navbar = () => {
  const location = useLocation();

  return (
    <nav className='navbarList'>
      <ul>
        <li>
            <Link className={location.pathname === '/' ? "activated" : ""} to='/' >Home</Link>
        </li>
        <li>
            <Link className={location.pathname === '/about-us' ? "activated" : ""} to='/about-us' >About-Us</Link>
        </li>
        <li>
            <Link to={'/products'} className={location.pathname === '/products' ? 'activated' : ""} >Products</Link>
        </li>
        <li>
            <Link className={location.pathname === '/contact-us' ? "activated" : ""} to='/contact-us' >Contact-Us</Link>
        </li>
        <li>
            <Link className={location.pathname === '/admin' ? "activated" : ""} to='/admin' >Admin</Link>
        </li>
        <li>
            <Link className={location.pathname === '/infinitescroll' ? "activated" : ""} to='/infinitescroll' >InfiniteScroll</Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar

