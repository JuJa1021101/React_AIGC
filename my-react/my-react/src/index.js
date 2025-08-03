// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import './index.css';
// import App from './App';
// import reportWebVitals from './reportWebVitals';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// // If you want to start measuring performance in your app, pass a function
// // to log results (for example: reportWebVitals(console.log))
// // or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();



//入口文件
// console.log("----------")
// 节点
import ReactDOM from 'react-dom/client';
import React from 'react';

const root = ReactDOM.createRoot(
  document.getElementById('root')
);
// 节点
const element2 = React.createElement('h1', null, 'll')
console.log(element2)
// root.render(element)
// react 法宝 JSX语法
// 不是纯js,  react  jsx 语法  js里表达html的
const element = (<h1>郑大辉</h1>)
console.log(element);
root.render(element)