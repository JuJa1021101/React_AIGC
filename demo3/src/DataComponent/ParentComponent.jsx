import React, { Component } from "react";
import ChildComponent from "./ChildComponent";

export default class ParentComponent extends Component {
    constructor(props) {
        super(props);
        this.state = {
            receivedDate: null // 初始状态，用于保存从子组件接收到的值
        };
    }

    getDate = (date) => {
        this.setState({ receivedDate: date });
    };

    render() {
        return (
            <div>
                <h3>ParentComponent</h3>
                <ChildComponent onCustomEvent={this.getDate} />
                <p>从子组件传到父组件的值：{this.state.receivedDate}</p>
            </div>
        );
    }
}