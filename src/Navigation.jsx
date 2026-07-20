import {useState} from "react";
import Home from "./Home.jsx";
 import Phones from "./Phones.jsx";
 import Tablets from "./Tablets.jsx";
 import Accessories from "./Accessories.jsx";
import ButtonNav from "./ButtonNav.jsx";
import Favorites from "./Favorites.jsx";
import Cart from "./Cart.jsx";


export default function Navigation() {
    const [page, setPage] = useState('home');

    function handlePageChange(pageName) {
        setPage(pageName)
    }


    return (
        <header>
            <section className="buttonsNavMain">
            <nav className="buttonsLeft">
                <img className="logo" src="/logo.png"/>
                <ButtonNav onClick={() => handlePageChange('home')}>Home</ButtonNav>
                <ButtonNav onClick={() => handlePageChange('phones')}>Phones</ButtonNav>
                <ButtonNav onClick={() => handlePageChange('tablets')}>Tablets</ButtonNav>
                <ButtonNav onClick={() => handlePageChange('accessories')}>Accessories</ButtonNav>
            </nav>
            <nav className="buttonsRight">
                <button className="buttonNav2" onClick={() => handlePageChange('favorites')}><img src="/favorites.png"/></button>
                <button className="buttonNav2" onClick={() => handlePageChange("cartOpen")} ><img src="/cart.png"/></button>
            </nav>
            </section>

            {page === 'home' && <Home />}
            {page === 'phones' && <Phones />}
            {page === 'tablets' && <Tablets />}
            {page === 'accessories' && <Accessories />}
            {page === 'favorites' && <Favorites />}
            {page === 'cartOpen' && <Cart />}


        </header>

    )
}