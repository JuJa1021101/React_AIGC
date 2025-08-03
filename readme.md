# 前端第一框架React

- 来自facebook
- 特别适合中大型项目开发
- 学习成本 高


## 安装环境


- npm i -g create-react-app
    - react/vue 企业级应用 , create-react-app 来自facebook项目脚手架
    -  -g 全局安装 装到哪里去了？
        npm config ls  配置信息 

        create-react-app -> path -> prefix 

- create-react-app my-react     project-name 
    - 不再是index.html ,js css ,
        从0开始 
    - 不用从0开始 拿一个标准的项目模板，快速启动 


- my-react
    - src 开发目录， 代码的主战场
        index.js 入口文件
        index.css 全局样式文件
    - node_modules 存放依赖包
        package.json 项目描述文件
        react 18 最牛逼的现代开发框架
        react-dom 
    - public 静态资源目录
        index.html 首页
            - root  react 功能挂载点
    - localhost:3000 -> / -> index.html -> load index.js -> react 接管项目开发
    - package.json 项目描述文件

- create-react-app 做了什么事
    - git clone 模板项目
    - npm i 依赖    react react-dom
    - npm run start
    - web server       3000
    - public/index.html 作为首页
    - src/ 所有react开发代码会打包成 /public/js/bundle.js
        动态的加载到index.html 
    - react 功能 接管 root 开启react 世界

- defer 异步加载
    推迟到DOMContentLoaded 之后
    async
    defer是什么？？？
    defer 属性是一个用于控制脚本加载和执行顺序的重要属性
    defer 是 < script > 标签的一个布尔属性。当一个脚本标签包含 defer 属性时，这意味着这个脚本会被延迟执行，直到整个HTML文档完全解析完成。
    作用：
    延迟脚本执行：包含 defer 的脚本不会立即执行，而是等到HTML文档完全解析完毕后才执行。这与不带任何属性的普通脚本不同，普通脚本会在解析到该标签时立即执行，暂停HTML解析。

    保持脚本顺序：即使有多个带 defer 的脚本，这些脚本也会按它们在文档中出现的顺序依次执行。这使得脚本之间的依赖关系可以被正确处理。
    好处：
    提高页面加载性能：使用 defer 属性可以让浏览器在解析HTML文档的同时异步下载脚本文件，从而加快页面的加载速度。

    保证DOM可用：因为带有 defer 属性的脚本会在文档完全解析完毕后执行，这意味着在脚本执行时，整个DOM已经构建完成。因此，你可以安全地操作DOM而不必担心元素尚未加载的问题。
