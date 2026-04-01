import React from 'react';
import { useState,useEffect } from 'react';
import "./App.css";
import ProductCard from './components/ProductCard';

function App(){
  const [products,setProducts]=useState([]);
  const [loading,setLoading]=useState(true);

  useEffect(()=>{
    const fetchProducts=async()=>{
      try{
        const res=await fetch("https://dummyjson.com/products");
        if(!res.ok){
          throw new Error("Failed to fetch");
        }
        const data=await res.json();
        setProducts(data.products);
      }catch(error){
        console.log(error);
      }finally{
        setLoading(false);
      }
    };
    fetchProducts();
  },[]);
  if(loading){
    return <h2 className="loading">Loding..................</h2>
  }
  return(
    <div className="cointainer">
      {products.map((product) =>(
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
export default App;