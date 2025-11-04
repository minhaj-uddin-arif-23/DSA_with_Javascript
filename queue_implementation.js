// queue implementation using object
/*
  [1,2,3,4] => [1,2,3]
*/

class Queue {
  constructor() {
    this.value = [];
  }
  // 0(1)
  enqueue(item) {
    this.value.push(item);
  }
  // 0(1)
  isEmpty() {
    if (this.value.length === 0) {
      return undefined;
    }
  }
  // 0(1)
  dequeue() {
    if (!this.isEmpty()) {
      return this.value.shift();
    }
  }
  // 0(1)
  findPeek() {
    if (!this.isEmpty()) {
      return this.value[0];
    }
  }
  size() {
    if (!this.isEmpty()) {
      return this.value.length;
    }
  }
  // o(n)
  print() {
    console.log(this.value.join(" -> "));
  }
}

const queue = new Queue();
queue.enqueue(2);
queue.enqueue(5);
queue.enqueue(9);
queue.enqueue(12);
queue.print();
console.log("first element -> " + queue.findPeek());

queue.dequeue();
queue.print();
console.log("first element -> " + queue.findPeek());

console.log(queue.size());
