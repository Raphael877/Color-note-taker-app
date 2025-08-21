import React from 'react'
import './App.css'
import Button from './Component/Button.jsx'
import Colors from './Component/Colors.jsx'
import Text from './Component/Text.jsx'
import Input from './Component/Input.jsx'
import Saved from './Component/Saved.jsx'
import { useState, useReducer } from 'react'

const theTodos=[]

const reducer =(state, action)=>{
  if(action.type === "ADD_TODO"){
    return [...state, action.payload]
  }
  if(action.type === "EDIT_TODO"){
    return state.map(todo => 
      todo.id === action.payload.id ? {...todo, text: action.payload.text} : todo
    )
  }
  if(action.type === "SAVE_TODO"){
    return state.map(todo => 
      todo.id === action.payload.id ? {...todo, onEdit: false} : todo
    )
  }
  if(action.type === "TO_EDIT"){
    return state.map(todo => 
      todo.id === action.payload.id ? {...todo, onEdit: true} : todo
    )
  }
  if(action.type === "TOGGLE_TODO"){
    return state.map(todo => 
      todo.id === action.payload.id ? {...todo, saved: !todo.saved} : todo
    )
  }
  if(action.type === "DELETE_TODO"){
    return state.filter(todo => todo.id !== action.payload.id)
  }
  return state;
}

const App = () => {

  const [capital, dispatch] = useReducer(reducer, theTodos);
  const [inputText, setInputText] = useState("");
  const [colorState, setColorState] = useState("");

  const addTodos = () => {
    if (inputText.trim() === "") return;
    dispatch({ type: "ADD_TODO", payload: { id: capital.length + 1, text: inputText, onEdit: false, saved: false, color: colorState } });
    setInputText("");
  };

  const editTodos=(id, text)=>{
    dispatch({type: "EDIT_TODO", payload: {id, text}});
  }

  const onSave=(id)=>{
    dispatch({type: "SAVE_TODO", payload: {id}});

  }
  
  const toEdit=(id)=>{
    dispatch({type: "TO_EDIT", payload: {id}})
  }
  

  const changeStatus=(id)=>{
    dispatch({type: "TOGGLE_TODO", payload: {id}});
  }

  const deleteTodo=(id)=>{
    dispatch({type: "DELETE_TODO", payload: {id}})
  }


  return (
    <div className='app'>
      <div className='first'>
        <Input setInputText={setInputText} inputText={inputText}/>
        <Button style={{backgroundColor: "#b94f28ff",
              color: "white",   
              border: "none",
              paddingBlock: 15,
              paddingInline: 20,
              borderRadius: 27,
              cursor: "pointer"}}
               action={addTodos}>Add</Button>
        <Colors setColorState={setColorState}/>
        <div className='text-content'>
          {
            capital.map((e)=>(
              e.saved === false ?
              <Text key={e.id} info={e} toEdit={toEdit} editTodos={editTodos} onSave={onSave} changeStatus={changeStatus} deleteTodo={deleteTodo}/>: null
            ))
          }
        </div>
      </div>
      <Saved>
        {
            capital.map((e)=>(
              e.saved === true ?
              <Text key={e.id} info={e} toEdit={toEdit} editTodos={editTodos} onSave={onSave} changeStatus={changeStatus} deleteTodo={deleteTodo}/>: null
            ))
          }
       </Saved>
       
    </div>
  )
}

export default App
