import React from "react"
import AppHeaher from './components/AppHeaher'
//父组件
const App = () =>{
  return (
    <div className="container">

      {/* 子组件 */}
      <AppHeaher name = '李亮'></AppHeaher>
    </div>
  )
}

export default App