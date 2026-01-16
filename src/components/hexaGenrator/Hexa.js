import React, { useState } from 'react'
import {ToastContainer, toast} from 'react-toastify';

const Hexa = () => {

    const [hexaColors,setHexacolors] = useState([])

    const Button = (props) => {
        return <button className='btn btn-outline-primary text-center w-25 p-2 rounded' onClick={props.onClick} >Generate</button>
    }

    const Main = ({colors,copyColor})=>{ 
        const list = colors.map((color)=><div onClick={()=>copyColor(color)} className='d-flex flex-column text-center text-white mb-2 w-100' style={{backgroundColor:color,height:'50px'}}>{color}<span>click to copy</span></div>)
         return <div className='d-flex flex-column justify-content-center align-items-center'>{list}</div>
    }


    const generateColors = () => {
        
        let str = '0123456789abcdef'
        let hexaArr = []

        for (let i= 0; i < 5; i++) {
            let color = ''
            for (let j = 0; j < 6; j++) {
                let index = Math.floor(Math.random() * str.length)
               
                color += str[index]
            }
            hexaArr.push('#' + color)
        }
        setHexacolors(hexaArr)    
    }

    const copyColor = (color)=>{
        navigator.clipboard.writeText(color);
        toast('Copy to Clipboard' )
    }


    return (
        <div className='container mt-5 w-50 p-3'>
            <div className='d-flex flex-column justify-content-center align-items-center p-2 rounded-top'>
                <h5>Hexadecimal Color Generator</h5>
                <Button onClick={generateColors} />
            </div>
            <div className='container mt-5 w-100 p-3'>
                {hexaColors.length > 0  && <Main colors={hexaColors} copyColor={copyColor}/>}
                {hexaColors.length === 0 && <h5 style={{textAlign:'center',color:'grey'}}>Discover a new color with every click. Use it for fun,
                  inspiration, or whenever you need a fresh color idea.</h5>}
            </div>
            <ToastContainer/>
        </div>
    )
}

export default Hexa
