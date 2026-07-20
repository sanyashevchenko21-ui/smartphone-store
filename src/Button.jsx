export default function Button({children,onClick, isActive}){
    return (
        <button className = {isActive ? 'buttonPassive' : 'buttonAddToCart'} onClick={onClick}>{children}</button>
    )
}