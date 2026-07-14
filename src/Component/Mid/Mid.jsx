import React from 'react'
import './Mid.css'
import { Navigate, useNavigate } from 'react-router-dom';
 function Mid() {
  const navigate=useNavigate()
  return (
          <div className="mid-Banner">
             <button className='btn' onClick={()=>navigate('/collections')}>SHOP NOW</button>
            
  <div className="mid-content">
    <span className="offer-tag">SPECIAL COMBO OFFER</span>
    <h2>
      UP TO <span>50%</span> OFF
    </h2>
   
  </div>
</div>
  )
}
export default Mid

