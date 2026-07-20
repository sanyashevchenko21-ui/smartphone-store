import "./footer.css"
export default function Basement(){
    const clickButton = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }
    return (
    <div className="block">
        <hr className="hrfooter"/>
        <footer className="footerMainBlock">
            <img className="logo" src="/logo.png"/>
            <button>ENG</button>
            <button>UA</button>
            <button>GITHUB</button>
            <button>CONTACTS</button>
            <button>RIGHTS</button>
            <p className="paddingBackToTop" onClick={clickButton}>back to top</p>
                <button onClick={clickButton} className="buttonBackToTop">
                    <img className="imgBackToTop" src='/backToTop.png'/>
            </button>
        </footer>
</div>
    )
}