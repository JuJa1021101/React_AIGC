import React from 'react'
import './App.css'
import ClassP1 from './P1';
import P2fun from './P2fun';
import ParentComponent from './DataComponent/ParentComponent.jsx'

class ClassComponent extends React.Component{
    constructor(props) {
        super(props);
        this.state = { isActive: false };
        this.click2 = this.click2.bind(this); // 绑定方法
      }
    click2(){
       this.setState({isActive : !this.state.isActive})
        
        
    }

    click3 = () =>{
        console.log('1');
        
    }

    render(){
        return(
        <div className='container'>
            <h3>类组件</h3>
            <p>这是一个类组件</p>
            <button onClick={this.click2}>类按钮</button>
            <button onClick={this.click2}  className='bt2'>类按钮</button>
            <button onClick={this.click3}>类按钮3</button>
            <div className={this.state.isActive?'loader':''}></div>
            <ClassP1></ClassP1>
            <P2fun title="P2fun"></P2fun>
            <ParentComponent></ParentComponent>
        </div>
        )
    }
}


export default ClassComponent