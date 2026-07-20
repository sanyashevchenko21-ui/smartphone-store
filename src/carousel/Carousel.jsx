import './Carousel.css'
import {FaChevronLeft,FaChevronRight} from 'react-icons/fa'
import {useEffect, Children, cloneElement} from "react";
import {useState} from "react";

const PAGE_WIDTH = 1000

export default function Carousel({children}){
    const [pages,setPages] = useState([])
    const[offset, setOffset] = useState(0);

const handleLeftArowClick = () => {

    setOffset((currentOffset) => {
        const newOffset = currentOffset + PAGE_WIDTH
        return Math.min(newOffset,0)
    })
}
const handleRightArowClick = () =>{


    setOffset((currentOffset) => {
        const newOffset = currentOffset - PAGE_WIDTH

        const maxOffset = -(PAGE_WIDTH * (pages.length - 1))
        return Math.max(newOffset, maxOffset)
    })
}

    useEffect(()=>{
        setPages(
            Children.map(children, (child) =>{
                return cloneElement(child,{
                    style:{
                        height:'100%',
                        minWidth:`${PAGE_WIDTH}px`,
                        maxWidth:`${PAGE_WIDTH}px`,
                        objectFit: 'contain',
                        flexShrink: 0
                    }
                })
            })
        )
    },[])
    return (
        <div className="main-container">
            <FaChevronLeft className="arrow" onClick={handleLeftArowClick}/>
            <div className="window">
              <div className="all-pages-container"
              style={{
                  transform:`translateX(${offset}px)`,
              }}
              >
                  {pages}
              </div>
            </div>
            <FaChevronRight className="arrow" onClick={handleRightArowClick}/>
        </div>
    )
}