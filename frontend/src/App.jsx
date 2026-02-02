import React from 'react'
import {useState} from 'react'
import { useEffect } from 'react'
function App() {
  const [products, setProducts] = useState(null)
  useEffect(() => {
    async function fetchData(){
      await fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err))
    }
    fetchData()
  },[])
  return (
    <div>
     {products && products.map((item) => (
<div key={item.id}>
       <img src={item.image} alt = {item.title}/>
       <h3> {item.title} </h3>
       <p> {item.price} </p>
       <p> {item.description} </p>
</div>
))}
     
    </div>
  )
}

export default App
