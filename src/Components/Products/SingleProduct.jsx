import React from 'react'
import {useParams, useSearchParams} from "react-router-dom"


const SingleProduct = () => {

  const [search, setSearch] = useSearchParams();

  const handleSearch = () =>{
    setSearch({
      category: 'iphone17',
      price: '1lakh',
    })
  }

  
  
  const {userid} = useParams()
  return (
    <>
    <h1>This is Product {userid}</h1>
    <button style={{cursor:"pointer"}} type='submit' onClick={handleSearch}>Search</button>
    </>
  )
}

export default SingleProduct

