import React  from "react";

export default class PropsClass extends React.Component{

    render(){
        return(
            <div>
                <h3>类组件-props</h3>
                <p>接受到的数据{this.props.title}</p>
                <p>年龄：{this.props.age}</p>
                <ul>
                    {
                        this.props.arr.map((item,index) =>{
                            return <li key={index}>{item}</li>
                        })
                    }
                </ul>

                <p>名字：{this.props.user.name}</p>
            </div>
        )
    }
}