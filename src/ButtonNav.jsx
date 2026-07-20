export default function Button({children,onClick, isActive}){
    return (
        <button className="buttonNav" onClick={onClick}>{children}</button>
    )
}