import React from 'react'
import Button from './Button.jsx'
import './Text.css'

const Text = ({info, toEdit, editTodos, onSave, changeStatus, deleteTodo}) => {
  
  return (
    <div className='text' style={{backgroundColor: `${info.color}`}}>
      <div className='checkinp'>
      <input type="checkbox" value={info.saved} className='text-checkbox' onChange={()=> changeStatus(info.id)} />
      {info.onEdit? 
      <input value={info.text} className='edit-input' onChange={(e)=> editTodos(info.id, e.target.value) }/>:<p>{info.text}</p> }
      </div>
      <div className="text-buttons">
        <Button style={{backgroundColor: "#483731",
              color: "#dce3c4ff",
              border: "none",
              paddingBlock: 10,
              paddingInline: 10,
              borderRadius: 4,
              cursor: "pointer"}} action={deleteTodo} id={info.id}>Delete</Button>
        <Button style={{backgroundColor: "#483731",
              color: "#dce3c4ff",
              border: "none",
              paddingBlock: 10,
              paddingInline: 10,
              borderRadius: 4,
              cursor: "pointer"}} action={info.onEdit? onSave:toEdit} id={info.id}>{info.onEdit? "Save": "Edit"}</Button>
        </div>
     </div> 
  )
}

export default Text
