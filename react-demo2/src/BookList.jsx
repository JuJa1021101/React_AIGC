import React from 'react';

const BookList = ({ category,index }) => {
  // 这里你可以根据category的值来显示不同的图书列表
  // 我们这里简单示例一下
  return (
    <div>
      <h3>当前分类: {category} {index}</h3>
      <ul>
        {/* 这里你可以根据实际情况展示不同的图书 */}
        <li>图书1</li>
        <li>图书2</li>
        <li>图书3</li>
      </ul>
    </div>
  );
};

export default BookList;
