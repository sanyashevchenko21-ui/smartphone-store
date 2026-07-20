import BrandNewModels from "./NewModels.jsx"
import {useState} from "react";
export default function PhoneDetails( { phone }) {
 const[iphoneFace,iphoneNext]=useState("face1")

const[state,newState]=useState(phone.price1)
    return (
     <div>
     <h1 className="Text-Apple-iPhone" >Apple iPhone {phone.model} {phone.memory1}GB {phone.color}</h1>
        <div className="IphonePhotoAndCharacters">
         <section className="IphoneMainBlock">
             <section className="imagePhoneMini">
                 <img className="imageIphoneMiniMainBlock" onClick={() => iphoneNext("face1") } src={`./public/Iphone 17 Home/(face1)(mini)iPhone ${phone.model}.png`}/>
                 <img className="imageIphoneMiniMainBlock" onClick={() => iphoneNext("face2") } src={`./public/Iphone 17 Home/(face2)(mini)iPhone ${phone.model}.png`}/>
                 <img className="imageIphoneMiniMainBlock" onClick={() => iphoneNext("face3") } src={`./public/Iphone 17 Home/(face3)(mini)iPhone ${phone.model}.png`}/>
                 <img className="imageIphoneMiniMainBlock" onClick={() => iphoneNext("face4") } src={`./public/Iphone 17 Home/(face4)(mini)iPhone ${phone.model}.png`}/>
             </section>
         {iphoneFace === "face1" && <img  src={`./public/Iphone 17 Home/(face1)iPhone ${phone.model}.png`}/>}
         {iphoneFace === "face2" && <img  src={`./public/Iphone 17 Home/(face2)iPhone ${phone.model}.png`}/>}
         {iphoneFace === "face3" && <img  src={`./public/Iphone 17 Home/(face3)iPhone ${phone.model}.png`}/>}
         {iphoneFace === "face4" && <img  src={`./public/Iphone 17 Home/(face4)iPhone ${phone.model}.png`}/>}
             </section>
             <section className="activeBlock">
             <div className="TextIphoneMainBlock">
                 <p className="Text-Available-colors">Available colors</p>
                 <hr className="hr-in-IphoneMainBlock"/>
                 <p className="Text-Available-colors" >Select capacity</p>
                 <div>
                 <button className="buttonGB-in-Cart" onClick={() => newState(phone.price1)}>{phone.memory1}Gb</button>
                 <button className="buttonGB-in-Cart" onClick={() => newState(phone.price2)}>{phone.memory2}Gb</button>
                 <button className="buttonGB-in-Cart" onClick={() => newState(phone.price3)}>{phone.memory3}Gb</button>
                 </div>
                 <hr className="hr-in-IphoneMainBlock"/>
                 <strong className="PriceIphoneMainBlock">{state}$</strong><br/>
                 <button className="MainButtonAddToCart">Add to cart</button>
             </div>
         </section>
        </div>
         <div className="AddIphoneMainBlock">
             {phone.img1}
             {phone.img2}
             {phone.img3}
             {phone.img4}
             {phone.img5}
             {phone.img6}
             {phone.img7}
             {phone.img8}
             {phone.img9}
             {phone.img10}
             {phone.img11}
             {phone.img12}
        </div>
      </div>
      )
}