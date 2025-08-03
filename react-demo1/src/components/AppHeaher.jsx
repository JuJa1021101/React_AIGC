//类组件
// es6 Component基类 继承
import { Component } from "react";

class AppHeaher extends Component{
    constructor(props){
        super(props)
        console.log('1111')
        // 数据 props之外，还有state 自有状态
        this.state = {
            emoji :'笑脸'

        }
    }
        componentDidMount(){ 
            console.log('2222')
            setInterval(() =>this.changeEmoji(),3000)
        }
        componentDidUpdate(){
            console.log('update',this.state.emoji)
        }
        // setInterval(() =>{
        //     this.changeEmoji(),3000
        // })
        changeEmoji = () =>{

            this.setState({
                emoji :this.state.emoji === '笑脸' ? '哭脸' :'笑脸'
        })
        }
    
    //类里必须实现的方法 abstract
    //没有render() 没有渲染它
    render(){
        const { emoji } = this.state
        const { name } = this.props
        return (
            <div className="appheaher">
                <h1 className="title">{name}  {emoji}</h1>
            </div>
        )
    }
}


export default AppHeaher
// import { Component } from 'react';
// // 类组件
// // es6  Component基类 继承
// class AppHeader extends Component {

//     constructor(props) {
//         // super 父类构造函数 
//         super(props)
//         // 数据 props之外，还有state 自有状态
//         // state 状态
//         this.state = {
//             // 状态
//             emoji: '笑脸'
//         }

//         // setInterval(() => this.changeEmoji(), 3000)
//     }
//     // onload .... 
//     componentDidMount() {
//         // 组件已挂载
//         setInterval(() => this.changeEmoji(), 3000)
//     }

//     changeEmoji = () => {
//         this.setState({
//             emoji: this.state.emoji === '笑脸' ? '哭脸' : '笑脸'
//         })
//     }

//     // 类里的abstract 方法，必须实现的
//     // 没有render 哪里有html呢?
//     render() {
//         const { name } = this.props
//         const { emoji } = this.state

//         return (
//             <div className="app-header">
//                 <h1 className="title">{name}  {emoji}</h1>
//             </div>
//         )
//     }
// }

// export default AppHeader