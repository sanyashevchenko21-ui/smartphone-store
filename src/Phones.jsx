
import './Home.css';
import Button from "./Button.jsx";
import {useState} from "react";
import PhoneOnClick from "./PhoneOnClick.jsx";
import ItemIphone from "./ItemIphone.jsx";
import "./Phones.css"

 export default function Phones() {
    ////SORT
     const[oldState,newState ]=useState('highest')
     function filter(state){
         newState(state.target.value)
     }
     const sortPhones = [...ItemIphone].sort((a,b) => {
         const priseA = a.price;
         const priseB = b.price;
         if(oldState === 'cheapest'){
             return priseA - priseB;
         }
         else{
             return priseB - priseA;
         }
     })
     ////itc...
    const[buttonOff, buttonOn] = useState('home')
    function handleClick(clicked) {
        buttonOn(clicked)
    }

const[cartItems,setCartItems]=useState([])
    function addToCart(phone){
        setCartItems([...cartItems,phone])
    }

const[state,click]=useState(null)
if(state !== null){
    return (
        <PhoneOnClick
        phone = {state}
        />
    )
}
    return (
        <main>
            <div>
                <div className="filterBlock">
                    <section className="filter">
                        <p className="Sort-by">Sort by</p>
                        <select className="filterButton" value={oldState} onChange={filter}>
                            <option value="cheapest">cheapest</option>
                            <option value="highest">highest</option>
                        </select>
                    </section>
                    <h1 className="mobilePhones">Mobile phones</h1>
                </div>
            </div>

        <div className="Goods-Item">

            {sortPhones.map((phone) => (
                <section onClick={() => click(phone)} className = "modelIphone" key={phone.id}>
                    <div className="image">{phone.img}</div>
            <p className="infoInBlock">Apple Iphone {phone.model} {phone.memory} GB <br/>{phone.color}</p>
            <p className="mainPrice"><strong className="infoInBlock price">${phone.price}</strong><del>${phone.oldPrise}</del></p>

            <hr/>
            <p className="infoInBlock">Screen<strong >{phone.phoneScreen}</strong></p>
            <p className="infoInBlock">Capacity<strong >{phone.memory}GB</strong></p>
            <p className="infoInBlock">Ram<strong >{phone.ram}GB</strong></p>
            <div className="addToCart">
                <Button isActive={buttonOff === 'click'} onClick={() => {handleClick('click'); addToCart(phone);}} >Add to cart</Button>
                <img className="favoritesAddToCart" src={"./favorites.png"}/>

            </div>
        </section>
        ))}
        </div>

        </main>
    )
}