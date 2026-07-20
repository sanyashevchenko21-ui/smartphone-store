import ItemIphone from "./ItemIphone.jsx";
import React, { useState } from 'react';
import "./Cart.css"

export default function Cart({iphoneid}){
    const phoneInCart = ItemIphone.find((item) => item.id === iphoneid);
    if(iphoneid === null || !phoneInCart){
        return (<div>Корзина пуста</div>)
    }

    const[statePrice,newPrice] = useState('M1')
    let displayPrice
    if(statePrice === 'M1'){
        displayPrice = phoneInCart.price1
    }
    if(statePrice === 'M2'){
        displayPrice = phoneInCart.price2
    }
    if(statePrice === 'M3'){
        displayPrice = phoneInCart.price3
    }


    const[count,click] = useState(1)
    const handlePlus = () => {
        click(count + 1)
    }
    const handleMinus = () => {
        if(count>=2){
            click(count-1)
        }
    }


    return (
<div className="mainModul">
    <section className="modul">
        {phoneInCart.img}
        <p>{phoneInCart.model}</p>
        <button className="buttonGB-in-IphoneMainBlock" onClick={() => newPrice('M1')}>{phoneInCart.memory1}</button>
        <button className="buttonGB-in-IphoneMainBlock" onClick={() => newPrice('M2')}>{phoneInCart.memory2}</button>
        <button className="buttonGB-in-IphoneMainBlock" onClick={() => newPrice('M3')}>{phoneInCart.memory3}</button>
        <div className="blockPlus">
        <button onClick={handleMinus}>-</button>
        {count}
        <button onClick={handlePlus}>+</button>
        </div>

        <button className="totalPrice">totalPrice {displayPrice * count}$</button>
    </section>
</div>
    )
}