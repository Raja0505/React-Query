import Navbar from "./Components/Navbar/Navbar";
import {Routes, Route} from 'react-router-dom'
import { Home,AboutUs,ContactUs,Products,Admin,NotFound,SingleProduct,Seller, Sales,Users, InfiniteScroll} from "./Components/Exporter";
 const App = ()=>{
  return (
    <>
    <t1>Working on Query</t1>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/about-us" element={<AboutUs/>} />
      <Route path="/contact-us" element={<ContactUs/>} />
      <Route path="/products" element={<Products/>} />
      <Route path="/products/:userid" element={<SingleProduct/>} />
      <Route path="/Admin" element={<Admin/>}>
      <Route path="sales" element={<Sales/>}/>
      <Route path="seller" element={<Seller/>} />
      <Route path="users" element={<Users/>}/>
      </Route>
      <Route path="/infinitescroll" element={<InfiniteScroll/>} />
      <Route path="*" element={<NotFound/>} />
    </Routes>
    </>
  )
}

export default App;
