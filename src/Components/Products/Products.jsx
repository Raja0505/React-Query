import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { dummyArticles } from '../Exporter'
import { useSearchParams } from 'react-router-dom'

const Products = () => {
  const [search, setSearch] = useSearchParams();
  const [articles, setArticles] = useState(dummyArticles)
  const Category = search.get('category');
  const SortByView = search.get('sortByView');
  
  const handleSort = () => {
    setSearch({
      sortByView : 'true', 
      category : "electronics"
    });
  }

  let FilteredArticles = articles;

  if(Category){
    FilteredArticles = FilteredArticles.filter((articles)=> articles.category === Category )
  }

  if(SortByView === 'true'){
    FilteredArticles = FilteredArticles.sort((a,b)=> a.views - b.views);
  }

  const DeleteProduct = (id)=>{
    setArticles(prevArticles => prevArticles.filter((product)=> product.id !== id))
  }
  
  return (
    <>
    <h1>You are on Products Page</h1>
    <button onClick={handleSort} style={{padding:"5px", background: "burlywood", outline:"none", borderRadius:"6px", border:"none", cursor:"pointer"}}>Sort Products</button>
     <ul>
      <table>
        <tbody>
      {FilteredArticles.map((articles)=> (
        <tr key={articles.id}>
          <td>
        <li key={articles.id}>{`Product Name : ${articles.title} -- ${articles.views} Views -- Category (${articles.category})`}</li>
          </td>
          <td>
            <button style={{cursor: 'pointer'}} onClick={() => DeleteProduct(articles.id)}>Delete Product</button>
          </td>
        </tr>
      ))}
      </tbody>
      </table>
     </ul>
    <hr></hr>
    <h2 style={{textAlign:"center", marginTop:"30px"}}>Below is the list of products...</h2>
    <ul style={{listStyle:"none", display: 'flex' , justifyContent:"space-around"}}>
      <li style={{ fontSize:"18px"}}>
        <Link to="/products/1">Product 1</Link>
      </li>
      <li style={{fontSize:"18px"}}>
        <Link to="/products/2">Product 2</Link>
      </li>
      <li style={{fontSize:"18px"}}>
        <Link to="/products/3">Product 3</Link>
      </li>
    </ul>
    </>
  )   
}

export default Products

