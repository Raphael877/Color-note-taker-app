import React from 'react'
import './Input.css'

const Input = ({setInputText, inputText}) => {
  return (
  <input value={inputText} className="inputform" placeholder="Input text" onChange={(e)=> setInputText(e.target.value)}/>
  )
}
export default Input
