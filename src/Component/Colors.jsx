import React from 'react'
import './Colors.css'

const Colors = ({setColorState}) => {
    const colors = ["red", "green", "blue", "orange", "yellow", "purple", "gray"];

  return (
    
    <div className='colors'>
        <div className="red" style={{backgroundColor: `${colors[0]}`}} onClick={()=>setColorState(colors[0])}></div>
        <div className="green" style={{backgroundColor: `${colors[1]}`}} onClick={()=>setColorState(colors[1])}></div>
        <div className="blue" style={{backgroundColor: `${colors[2]}`}} onClick={()=>setColorState(colors[2])}></div>
        <div className="orange" style={{backgroundColor: `${colors[3]}`}} onClick={()=>setColorState(colors[3])}></div>
        <div className="yellow" style={{backgroundColor: `${colors[4]}`}} onClick={()=>setColorState(colors[4])}></div>
        <div className="purple" style={{backgroundColor: `${colors[5]}`}} onClick={()=>setColorState(colors[5])}></div>
        <div className="gray" style={{backgroundColor: `${colors[5]}`}} onClick={()=>setColorState(colors[6])}></div>
    </div>
  )
}

export default Colors
