import Carousel from "./carousel/Carousel.jsx";
import Phones from "./Phones.jsx";
import BrandNewModels from "./NewModels.jsx"
import {useState} from "react";
import PhoneDetails from "./PhoneDetails.jsx"
import "./HomeButton.css"

export default function Home() {

    const[selectedPhone,setSelectedPhone] = useState(null)
    if(selectedPhone !== null){
        return (
            <PhoneDetails
                phone={selectedPhone}
            />
        )
    }
    return (

        <div>
            <h1 className="welcome">Welcome to iSpace store!</h1>
            <Carousel>
                <img src="/carusel1.png" className="carusel1"/>
                <img src="/carusel2.png" className="carusel2"/>
                <img src="/carusel3.png" className="carusel3"/>
                <img src="/carusel4.png" className="carusel4"/>
            </Carousel>
            <h1 className="newModelsText">Brand new models</h1>
            <div className="New-Goods-Item">
            {BrandNewModels.map((phone) => (
                <div key={phone.id}>
                <section className = "modelIphoneHome" onClick={() => setSelectedPhone(phone)}>
                    <div className="image">{phone.img}</div>
                    <p className="infoInBlock">Apple Iphone {phone.model} {phone.memory} GB <br/>{phone.color}</p>
                    </section>
                </div>
            ))}
                </div>
        </div>
    )
}
