import React from 'react';

function ProductCard({product}){
    return <div className="card">
        <img src={product.thumbnail} alt="" className="image"/>
        <h3 className="title">{product.title}</h3>
        <p className="price">{product.price}</p>
        <p className="des">{product.description.substring(0,60)}..........</p>
        <button className="button">Add to Cart</button>
    </div>
}
export default ProductCard;