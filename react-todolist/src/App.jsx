

import React, { Component } from "react"
import Todolist from './components/todolist'
import Todoform from "./components/todoform"
import './App.css'
import Storage from "./utils/storage"

const instance = Storage.getInstance();
class App extends Component{
  constructor(props){
    super(props)

    const savedtodos = JSON.parse(instance.getItem('todo'))||[];

    this.state = {
      todos:savedtodos      
      ,
    }

  }

  componentDidUpdate(){
    instance.setItem('todo',JSON.stringify(this.state.todos))
  }
  addTodo = (text) => {
    this.setState({

      todos : [
        ...this.state.todos,
        {
          text,
          completed:false,
        }
      ]
  })
  }
  toggleTodo = (index) => {
    const newTodos = [...this.state.todos]
    newTodos[index].completed = !newTodos[index].completed
    this.setState({
      todos: newTodos
    })
  }
  deleteTodo = (index) => {
    const newTodos = [...this.state.todos];
    newTodos.splice(index,1);
    this.setState({
      todos:newTodos
    })
  }

  editTodo = (index,text) => {
    const newTodos = [...this.state.todos];//重新开辟一个新数组，重新去拿到相关的值，避免和之前的数据纠缠
    newTodos[index].text = text;
    this.setState({
      todos:newTodos
    })
  }
  



  render(){
    const {todos} = this.state;

    
    return(
          <div className ='todo-app'>
            <h1 className="todo-app__title">Todo List</h1>
            <Todoform addTodo={this.addTodo}></Todoform>
            <Todolist todos={todos}
                      toggleTodo={this.toggleTodo}
                      deleteTodo={this.deleteTodo}
                      editTodo={this.editTodo}></Todolist>
            {/* 自定义React组件的类名和函数名应以大写字母开头。 */}
            {/* 在JSX中，React根据首字母是否大写来区分自定义组件和HTML原生元素。
以大写字母开头的名称被认为是React组件，如<TodoForm />。
以小写字母开头的名称被认为是HTML原生元素，如<div>。 */}
          </div>
    )
  }
}
// addTodo方法：将addTodo定义为类的一个方法，并在构造函数中绑定该方法。
// Todoform组件传递addTodo方法：在渲染Todoform时，通过props将addTodo方法传递给它，以便子组件能够调用该方法添加新任务。
// Todolist组件传递todos数据：将todos数组通过props传递给Todolist组件，以便在子组件中显示任务列表。
// 修正class属性：在JSX中，使用className而不是class来定义CSS类名。


export default App
// import React, { Component } from "react";
// import Todolist from './components/todolist';
// import Todoform from "./components/todoform";
// import './App.css';

// class App extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       todos: [
//         {
//           text: '写算法',
//           completed: false,
//         },
//       ],
//     };
    
//     this.addTodo = this.addTodo.bind(this);
//   }

//   addTodo(text) {
//     this.setState({
//       todos: [
//         ...this.state.todos,
//         {
//           text,
//           completed: false,
//         },
//       ],
//     });
//   }

//   render() {
//     const { todos } = this.state;

//     return (
//       <div className="todo-app">
//         <h1 className="todo-app__title">Todo List</h1>
//         <Todoform addTodo={this.addTodo} />
//         <Todolist todos={todos} />
//       </div>
//     );
//   }
// }

// export default App;
