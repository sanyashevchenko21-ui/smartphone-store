import "./Phones.css"
import {useState} from "react";
import Basket from "./Cart.jsx";
import Carousel from "./carousel/Carousel.jsx";
import Cart from "./Cart.jsx";

export default function({phone}){
    const[iphoneFace,iphoneNext]=useState("face1")
    const[state,newState]=useState(phone.price1)

    const[idState,newId]=useState(null)
    if(idState !== null){
        return(
        <Cart
            iphoneid = {idState}
        />
        )
    }
    return (
    <div>
        <h1 className="Text-Apple-iPhone" >Apple iPhone {phone.model} {phone.memory1}GB {phone.color}</h1>
        <div className="IphonePhotoAndCharacters">
        <section className="IphoneMainBlock">
            <section className="imagePhoneMini">
                <img className="imageIphoneMiniMainBlock" onClick={() => iphoneNext("face1") } src={`./public/Iphone 17 Phones/(face1)(mini)iPhone ${phone.model} ${phone.color}.png`}/>
                <img className="imageIphoneMiniMainBlock" onClick={() => iphoneNext("face2") } src={`./public/Iphone 17 Phones/(face2)(mini)iPhone ${phone.model} ${phone.color}.png`}/>
                <img className="imageIphoneMiniMainBlock" onClick={() => iphoneNext("face3") } src={`./public/Iphone 17 Phones/(face3)(mini)iPhone ${phone.model} ${phone.color}.png`}/>
                <img className="imageIphoneMiniMainBlock" onClick={() => iphoneNext("face4") } src={`./public/Iphone 17 Phones/(face4)(mini)iPhone ${phone.model} ${phone.color}.png`}/>
            </section>
            {iphoneFace === "face1" && <img  src={`./public/Iphone 17 Phones/(face1)iPhone ${phone.model} ${phone.color}.png`}/>}
            {iphoneFace === "face2" && <img  src={`./public/Iphone 17 Phones/(face2)iPhone ${phone.model} ${phone.color}.png`}/>}
            {iphoneFace === "face3" && <img  src={`./public/Iphone 17 Phones/(face3)iPhone ${phone.model} ${phone.color}.png`}/>}
            {iphoneFace === "face4" && <img  src={`./public/Iphone 17 Phones/(face4)iPhone ${phone.model} ${phone.color}.png`}/>}
        </section>
        <section className="activeBlock">
            <div className="TextIphoneMainBlock">
                <p className="Text-Available-colors">Available colors</p>
                <hr className="hr-in-IphoneMainBlock"/>
                <p className="Text-Available-colors" >Select capacity</p>
                <div>
                    <button className="buttonGB-in-IphoneMainBlock" onClick={() => newState(phone.price1)}>{phone.memory1}Gb</button>
                    <button className="buttonGB-in-IphoneMainBlock" onClick={() => newState(phone.price2)}>{phone.memory2}Gb</button>
                    <button className="buttonGB-in-IphoneMainBlock" onClick={() => newState(phone.price3)}>{phone.memory3}Gb</button>
                </div>
                <hr className="hr-in-IphoneMainBlock"/>
                <strong className="PriceIphoneMainBlock">{state}$</strong><br/>
                <button className="MainButtonAddToCart" onClick={() => newId(phone.id)} >Add to cart</button>
            </div>
        </section>
    </div>
    </div>
    )
}