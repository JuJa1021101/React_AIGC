# TodoList

    - 组件拆分能力
        - 编程思维
        - 组件是分类去完成事情的人，页面由每一个组件构成，而不是html
        - react/vue 组件化
            props state 生命周期

    - css 单独编写 组件引入
    - 数据管理
        - todos
            - TodoList  父子组件    todoform也要处理数据 继续往上传
                -TodoItem   props 不能处理这个数据 得往上传

        - todoform 表单也会用到数据 会增加todos
        - 父组件把操作数据的方法都准备好了
        - 子组件可以安心的负责渲染

        父组件负责数据的管理，子组件负责渲染


- 数据状态的一致性
    - 表单组件比较复杂
    - 表单组件也叫受控组件
    - inputText state
    - 数据状态的一致性  数据和状态要一一对应
    - 数据是什么样的 ，状态一定是什么样的
    - input 界面状态与inputText 绑定
    - value = {inputText} 数据绑定
    - onchange setState inputText
    vue/react 区别

- 循环列表
    - vue v-for
    - react {js 的运行区域,返回值占位}
    {
        todos.map((todo,index) => (
            <TodoItem />
        ))
    }



## 性能优化
    引擎包含 渲染引擎 和 js引擎
    - 过路费交太多
        渲染引擎 js引擎
        把1w次的字符串先拼接再去挂载dom数
        .innerHTML = 整体
    - 缓存dom节点

- 重绘 repain
- 重排 reflow 回流
    DOM修改，引发了DOM几何尺寸的改变,（宽高，隐藏元素）
    自己之外，其他元素的几何属性和位置也会受到影响

重排比重绘更耗费性能，所以重绘会比重排快

    render tree -> 变化 -> 回流 -> 重绘  


- 页面绘制
    HTML/CSS/JS资源 -> 浏览器内核 -> 图像
    parseHTML -> style 计算样式 ->layout（计算图层布局） -Paint绘制图层->Composite整合图层成页面

    三者都会阻塞

- 渲染引擎
    - 不用等js 最后
    - HTML解析器 DOM parser DOM树
    - CSS解析器 css文档  生物样式规则 CSS OM树
    - DOM树 + CSSOM树 -> 渲染树
    - 图层布局计算模块 输入是render tree  输出是layout tree （精确的位置和大小）
    - 视图绘制模块 （CPU -> GPU）

- JS引擎 霸道的
    - 编译执行JS代码
    - 重绘 重排

从右到左
# myList .list-item {

}

- 避免使用通配符
- 关注可以通过继承实现的属性
- 少用标签选择器
- 不要花蛇添足

.myList#title
#title

- 减少嵌套
    开销高
        

- todoList 存储
    - 采用了单例 Storage模块封装
    - utils 工具类
    - addtodo setitem
        editTodo setitem
        deleteTodo setitem
        componentDidUpdate 只用此处写一次
