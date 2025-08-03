import React from "react";

class ChildComponent extends React.Component {
    handleClick = () => {
        const date = "你好"
        this.props.onCustomEvent(date); // 在事件处理程序中调用父组件传递下来的方法
    }

    render() {
        return (
            <button onClick={this.handleClick}>
                Click to send date to parent
            </button>
        );
    }
}

export default ChildComponent;