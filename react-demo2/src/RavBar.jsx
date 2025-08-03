// import React from 'react';
// import './NavBar.css';
// import { Component } from 'react';

// class nav extends Component {
//     constructor(props) {
//         super(props)
//         this.state = {
//             index :0,

//         }
//     }

//     changeindex = (e) => {
//         this.setState({
//             index: e
//         })
//     }

//     handleindex = (e) => {
//         this.setState({
//             index: e
//         })
//     }
// render() {

//     return (
//         <div className="nav-bar">
//             <h2 className="nav-title">新书速递</h2>
//                 <span className="nav-item" onClick={this.handleindex}>全部</span>
//                 <span className="nav-item" onClick={this.handleindex}>文学</span>
//                 <span className="nav-item" onClick={this.handleindex}>小说</span>
//                 <span className="nav-item" onClick={this.handleindex}>历史文化</span>
//                 <span className="nav-item" onClick={this.handleindex}>社会纪实</span>
//                 <span className="nav-item" onClick={this.handleindex}>科学新闻</span>
//                 <span className="nav-item" onClick={this.handleindex}>艺术设计</span>
//                 <span className="nav-item" onClick={this.handleindex}>商业经管</span>
//                 <span className="nav-item" onClick={this.handleindex} >绘本漫画</span>
//                 <span className="nav-item more-link" onClick={this.handleindex}>更多»</span>

//         </div>
//     )

// }

// }

// export default nav;
import React, { Component } from 'react';
import './NavBar.css';
import BookList from './BookList'; // 假设你的子组件文件名为BookList.js

class NavBar extends Component {
  constructor(props) {
    super(props);
    this.state = {
      category: '全部',
    };
  }

  handleCategoryChange = (category) => {
    this.setState({
      category: category,
    });
  };

  render() {
    const categories = [
      '全部', '文学', '小说', '历史文化', '社会纪实', 
      '科学新闻', '艺术设计', '商业经管', '绘本漫画', '更多»'
    ];

    return (
      <div>
        <div className="nav-bar">
          <h2 className="nav-title">新书速递</h2>
          {categories.map((cat, index) => (
            <span
              key={index}
              className={`nav-item ${this.state.category === cat ? 'active' : ''}`}
              onClick={() => this.handleCategoryChange(cat)}
            >
              {cat}
            </span>
          ))}
        </div>
        <BookList category={this.state.category} />
      </div>
    );
  }
}

export default NavBar;
