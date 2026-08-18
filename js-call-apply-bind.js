/**
 * call、apply、bind
 * call 和 apply 都是为了改变某个函数运行时的上下文（context）而存在的，
 * 换句话说，就是为了改变函数体内部 this 的指向。
 *
 * JavaScript 的一大特点是，函数存在「定义时上下文」和「运行时上下文」
 * 以及「上下文是可以改变的」这样的概念。
 *
 * bind 同理，区别在于 bind 是返回对应函数，便于稍后调用；
 * apply、call 则是立即调用。
 */

/**
 * call
 * 第一个参数为函数内部 this 的值，剩余的参数为传入函数的具体参数
 * @param {Object} context 上下文，缺省为 window
 * @param {...*} args 传入函数的参数
 * @return {*} 函数执行结果
 */
Function.prototype.myCall = function (context) {
  let _context = context || window
  _context.fn = this
  const args = [...arguments].slice(1)
  const result = _context.fn(...args)
  delete _context.fn
  return result
}

/**
 * apply
 * 与 call 类似，只是第二个参数必须是数组
 * @param {Object} context 上下文，缺省为 window
 * @param {Array} args 传入函数的参数，必须是数组
 * @return {*} 函数执行结果
 */
Function.prototype.myApply = function (context) {
  let _context = context || window
  _context.fn = this
  let result
  if (arguments[1]) {
    result = _context.fn(...arguments[1])
  } else {
    result = _context.fn()
  }
  delete _context.fn
  return result
}

/**
 * bind
 * 绑定上下文并返回一个新函数，便于稍后调用
 * @param {Object} context 上下文
 * @param {...*} args 预设参数
 * @return {Function} 绑定后的新函数
 */
Function.prototype.myBind = function (context) {
  if (typeof this !== 'function') throw new TypeError('Error')
  const _this = this
  const args = [...arguments].slice(1)
  return function F() {
    if (this instanceof F) return new _this(...args, ...arguments)
    return _this.apply(context, args.concat(...arguments))
  }
}

/**
 * 使用示例
 */
const context = {
  name: 'web-front-end'
}

function printName(a, b) {
  return this.name + ' ' + a + ' ' + b
}

// call 立即执行，改变 this 指向
// console.log(printName.myCall(context, 1, 2)) // web-front-end 1 2

// apply 立即执行，改变 this 指向，参数必须是数组
// console.log(printName.myApply(context, [1, 2])) // web-front-end 1 2

// bind 返回新函数，稍后调用，this 固定为 context
// const bound = printName.myBind(context, 1)
// console.log(bound(2)) // web-front-end 1 2
