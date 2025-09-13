import { useEffect, useState } from "react"
import './App.css'

function App() {
  const [products,setproducts]=useState([])

  useEffect(function(){
    fetch('https://dummyjson.com/products')
    .then((res)=>res.json())
    .then(data=>setproducts(data.products),[])
  },[])
  return (
    <div id="wrapper">
    <header>
      <div class="container">
      <h2>Logo</h2>
      <ul>
        <li>Home</li>
        <li>Explore</li>
        <li>Contact</li>
      </ul>
      </div>
    </header>
      <nav id="sidebar">
      <h2>Filters</h2>
        <ul>
          <li>Status</li>
          <li>Price</li>
          <li>Collections</li>
          <li>Chains</li>
          <li>Categories</li>
          
        </ul>
      </nav>
      <main>
        <div className="container">
        {
          products.map((product)=>(
            <div className="card" key={product.id}>     
              <img src={product.images[0]} />
              <h2>{product.title}</h2>
              <p>{product.price}</p>
                
            </div>
          ))
        }
      </div>
      </main>
        <footer>
          <div class="container">

          </div>
        </footer>
     
    </div>
    
  )
}

export default App