import React from 'react'
import CartCounter from './hooks/CartCounter'
import Theme from './hooks/state/Theme'
import TextSize from './hooks/state/TextSize'
import BatteryLevel from './hooks/state/BatteryLevel'

const App = () => {
  return (
    <div>
      {/* <CartCounter/>
      <Theme/> */}
      {/* <TextSize/> */}
      <BatteryLevel/>
    </div>
  )
}

export default App