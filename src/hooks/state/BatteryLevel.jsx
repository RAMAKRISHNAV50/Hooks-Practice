import React, { useState } from 'react'

const BatteryLevel = () => {
    const [batteryLeval,setBatteryLevel]=useState(0)
    const BatteryIncrement = ()=>{
        if(batteryLeval>100){
            alert("Battery is full Remove Charging")
        }else{
            setBatteryLevel(batteryLeval+10)
        }
    }
    const BatteryDecrement = ()=>{
        if(batteryLeval<0){
            alert("Battery is dead plaese charge your phone")
        }else{
            setBatteryLevel(batteryLeval-10)
        }
    }
    const ResetBattery = ()=>setBatteryLevel(50)
    const getColor = () => {
    if (batteryLeval <= 20) return "text-danger";
    if (batteryLeval <= 50) return "text-warning";
    return "text-success";
  };
  return (
    <div className='card mx-5 p-4 my-5 shadow'>
        <p className='text-center fs-2 '>Battery Level & Counter App</p>
        <h1 className=' text-center display-3 fw-bold '>Battery Leval:{batteryLeval}%</h1>
        <div className="card-body d-flex justify-content-center">
        <button className='btn btn-success' disabled={batteryLeval==100} onClick={BatteryIncrement}>➕ 🔋</button>
        <button className='btn btn-warning mx-2' disabled={batteryLeval==0} onClick={()=>BatteryDecrement()}>➖ 🪫</button>
        <button className='btn btn-danger' onClick={()=>ResetBattery()}>Reset All</button>
        </div>
        <p className={` text-center display-3 fw-bold ${getColor()}`}>Battery Status 🔋</p>
    </div>
  )
}

export default BatteryLevel