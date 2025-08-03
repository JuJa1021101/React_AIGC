// 根组件
import AppHeader from './components/app-header'

const App = () =>{
  //App 的数据
  const name = '旅梦'
  return (
    <div className='container'>
      <AppHeader name={name} theme ='day'></AppHeader>
    </div>
  )
}

export default App