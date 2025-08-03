import React, { Component } from 'react';
import './todoform.css';

class TodoForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      inputText: ''
    };
  }

  handleChange = (event) => {
    this.setState({
      inputText: event.target.value
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    if (this.state.inputText.trim()) {
      this.props.addTodo(this.state.inputText);
      this.setState({
        inputText: ''
      });
    }
  };

  render() {
    return (
      <form className="todo-form" onSubmit={this.handleSubmit}>
        <input
          type="text"
          value={this.state.inputText}
          className="todo-form__input"
          onChange={this.handleChange}
        />
        <button type="submit" className="todo-form__button">
          提交
        </button>
      </form>
    );
  }
}

export default TodoForm;
