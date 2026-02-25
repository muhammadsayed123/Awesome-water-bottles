import React from 'react';
import './Bottle.css'

const Bottle = ({bottle,handleBuyNow}) => {
    // console.log(bottle)
    const {img,name,price,stock}=bottle

    return (
        <div className='card bottle'>
            <img src={img} alt="" />
            <h3>{name}</h3>
            <p>${price}</p>
            <p>{stock} reamining</p>
            <button onClick={()=>handleBuyNow(bottle)}>Buy Now</button>
        </div>
    );
};

export default Bottle;