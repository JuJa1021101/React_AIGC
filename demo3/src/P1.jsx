import React from "react";
import PropsClass from "./PropsClass";

export default class P1 extends React.Component{

    render(){
        return(
            <PropsClass title={"这是一个测试标题"} age={21} arr={["1",2,4,10]} user={{name:"123"}}></PropsClass>
        )
    }
}