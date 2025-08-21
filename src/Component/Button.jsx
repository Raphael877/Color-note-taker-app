import React from 'react'
import './Button.css'

const Button = ({ style, children, action, id }) => {
  return (
    <button className='button' style={style} onClick={()=> action(id)}>{children}</button>
  )
}

export default Button
