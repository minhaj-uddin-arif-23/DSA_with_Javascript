// Node class create
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }
  append(data) {
    const newNode = new Node(data);

    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      // 1. point one to another, 2. set tail newNode
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
  }
  prepend(data) {
    const newNode = new Node(data);

    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    this.length++;
  }
  insert(index, value) {
    if (index < 0 || index > this.length) {
      console.error("Index out of bound");
    }
    // user can mainly add 3 place append prepend middle
    if (index === 0) {
      return this.prepend(value);
    }
    if (index === this.length) {
      return this.append(value);
    }
    // insert the middle part

    let count = 0;
    let currentLeadingNode = this.head;
    while (count !== index - 1) {
      currentLeadingNode = currentLeadingNode.next;
      count++;
    }
  }
  remove() {}
  print() {
    const arr = [];
    let currentNode = this.head;
    while (currentNode !== null) {
      arr.push(currentNode.data);
      currentNode = currentNode.next;
    }
    console.log(arr.join(" -> "), "-> null");
  }
}
const LinkedLists = new LinkedList();
LinkedLists.append(11);
LinkedLists.append(12);
LinkedLists.append(14);
LinkedLists.prepend(20);
LinkedLists.prepend(40);
LinkedLists.prepend(60);

LinkedLists.print();
// append
// prepend
// remove
// insert
// print
