
import { Component } from 'react'
import './todoitem.css'

class TodoItem extends Component {
    constructor(props) {
        super(props)
        this.state = {
          isEditing: false,
          editText: this.props.todo.text
        }

    }

    handleEditChange = (event) => {
        this.setState({
            editText: event.target.value
        })
    }

    handleEditSave = () => {
        this.props.editTodo(this.props.index, this.state.editText)
        this.setState({
            isEditing: false
        })
    }
    
    render() {
        const { 
            todo,
            index,
            toggleTodo,
            deleteTodo,
        } =  this.props
        const { isEditing, editText } = this.state
        const { text, completed, } = todo
        // JS 运行区域
        return (
            <li className={`todo-item ${completed?'todo-item_completed':''}`} >
                {isEditing?(
                  <div>
                    <input 
                     type="text"
                     value={editText} 
                     onChange={this.handleEditChange} 
                     className="todo-item__Save"/>
                     <button className='todo-item__edit-input' onClick={this.handleEditSave}>保留</button>
                  </div>
                ):<div>
                    
                <span className='todo-item__text' onClick={() => toggleTodo(index)}>
                    {text}
                </span>
                
                <button className='todo-item__delete-btn'
                 onClick={() => deleteTodo(index)}>删除</button>
                 <button className='todo-item__edit-btn'
                 onClick={() => this.setState({isEditing: true})}>编辑</button>
                
            
            
                 </div>
                  }


            </li>
        )
    }
}

export default TodoItem