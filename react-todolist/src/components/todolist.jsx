import { Component } from "react";
import Todoitem from './todoitem.jsx'
import './todolist.css'

class todolist extends Component{
    
    constructor(props){
        super(props)


    }

    render(){
        const { todos,
                 toggleTodo,//todoitem组件中需要用到toggleTodo方法
                 deleteTodo,
                 editTodo,
         } = this.props
        return(
            <ul className="todo-list">
                {todos.map((todo,index) =>(//遍历todos数组 回调函数中todo为数组中的元素 index为数组中的索引
                    <Todoitem 
                    key={index} 
                    todo={todo} 
                    index={index} 
                    toggleTodo={toggleTodo} 
                    deleteTodo={deleteTodo}
                    editTodo={editTodo}></Todoitem>
                ))}
            </ul>

        )
    }
}

export default todolist