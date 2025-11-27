import React, { useState } from 'react'

const TextSize = () => {
    const [textSize,setTextSize]=useState(0)
    const handleIncrement =()=>{
        if(textSize>50){
            alert("you have reached the maximum font size")
        }else{
            setTextSize(textSize+2)
        }
    }
    const handleDecrement =()=>{
        if(textSize<10){
            alert("you have reached the minimum font size")
        }else{
            setTextSize(textSize-2)
        }
    }
    const handleReset =()=>setTextSize(16)
  return (
    <div className='card mx-5 p-4 my-5 shadow'>
    <h2 className='text-center '>Text size Resizer</h2>
        <h1 className='text-center display-3 fw-bold'>TextSize:{textSize}px</h1>
        <div className="card-body d-flex justify-content-center">
        <button className='btn btn-success' onClick={handleIncrement}>➕</button>
        <button className='btn btn-warning mx-2' onClick={()=>handleDecrement()}> ➖</button>
        <button className='btn btn-danger' onClick={handleReset}>Reset</button>
        </div>
        <h2 className='text-center'>Text size Resizer</h2>
    </div>

  )
}
export default TextSize