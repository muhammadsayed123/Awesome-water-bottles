import React, { use, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css'

const Bottles = ({bottlesPromise}) => {
    const bottles=use(bottlesPromise)
    // console.log(bottles)

    const [cart,setCart]=useState([])

    const handleBuyNow=(b)=>{
        // console.log('btn clicked',b)
        const newCart=[...cart,b]
        setCart(newCart)
    }

    return (
        <div>
            <h3>Bottles : {bottles.length}</h3>
            <h3>Added product : {cart.length}</h3>
            {/* <Bottle bottles={bottles}></Bottle> */}
            <div className='bottles-container'>
                {
                bottles.map(bottle=> <Bottle
                    key={bottle.id} 
                    bottle={bottle}
                    handleBuyNow={handleBuyNow}>
                    </Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;