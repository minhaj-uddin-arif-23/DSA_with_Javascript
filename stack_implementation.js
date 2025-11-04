// stack implementation using js array But class object
/*
  LIFO -> Last in fast out
  push 10
  push 20
  output 10 (20 <- peek value)
  pop
  peek
  isEmpty check 
  [1,2,3,4]
*/

class Stack {
  constructor() {
    this.value = [];
  }
  // 0(1)
  push(item) {
    this.value.push(item);
  }
  // 0(1)
  isEmpty() {
    if (this.value.length === 0) {
      return undefined;
    }
  }
  // 0(1)
  pop() {
    if (!this.isEmpty()) {
      return this.value.pop();
    }
  }
  // 0(1)
  findPeek() {
    if (!this.isEmpty()) {
      return this.value[this.value.length - 1];
    }
  }
  // o(n)
  print() {
    console.log(this.value.slice().reverse().join(" -> "));
  }
}

const stack1 = new Stack();
console.log(`top value is ` + stack1.findPeek());
console.log(stack1.isEmpty());
stack1.push(5);
stack1.push(8);
stack1.push(10);
stack1.push(12);
// stack1.pop();
stack1.print();
console.log(`top value is ` + stack1.findPeek());
console.log(stack1.isEmpty());
stack1.print();
console.log(`top value is ` + stack1.findPeek());
// [5,8] , 10
