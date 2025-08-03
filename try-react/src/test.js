// console.log('test');
// es6 module add.js 返回 add方法
// add.js 会返回多个方法，只需要 add
import Add,{ add,minus } from './add.js'

console.log(Add)
console.log(add(1,2))
console.log(minus(1,3))