import React from 'react'
import './Saved.css'

const Saved = ({children}) => {
    
  return (
    <div className='saved' style={{minWidth: 500, padding: 20, borderRadius: 20}}>
      <div className='saved-wrapper'>
          {children}
      </div>
    </div>
  )
}

export default Saved