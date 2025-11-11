class Node {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

class BinarySearchTree {
  constructor(root = null) {
    this.root = root;
  }

  /** insert(val): insert a new node into the BST with value val.
   * Returns the tree. Uses iteration. */

  insert(val) {
    const newNode = new Node(val);

    if (this.root === null) {
      this.root = newNode;
      return this;
    }

    let curr = this.root;

    while (true) {
      if (val < curr.val) {
        if (curr.left === null) {
          curr.left = newNode;
          return this;
        }
        curr = curr.left;
      } else {
        if (curr.right === null) {
          curr.right = newNode;
          return this;
        }
        curr = curr.right;
      }
    }
  }

  /** insertRecursively(val): insert a new node into the BST with value val.
   * Returns the tree. Uses recursion. */

  insertRecursively(val) {
    const newNode = new Node(val);

    if (this.root === null) {
      this.root = newNode;
      return this;
    }

    function findHelper(curr) {
      if (val < curr.val) {
        if (curr.left === null) {
          curr.left = newNode;
          return;
        } else {
          findHelper(curr.left);
        }
      } else {
        if (curr.right === null) {
          curr.right = newNode;
          return;
        } else {
          findHelper(curr.right);
        }
      }
    }

    findHelper(this.root);
    return this;
  }

  /** find(val): search the tree for a node with value val.
   * return the node, if found; else undefined. Uses iteration. */

  find(val) {
    let current = this.root;
    while (current) {
      if (current.val === val) {
        return current;
      }
      current = val < current.val ? current.left : current.right;
    }
  }

  /** findRecursively(val): search the tree for a node with value val.
   * return the node, if found; else undefined. Uses recursion. */

  findRecursively(val) {
    function findHelp(curr) {
      if (curr === null) return undefined;

      if (curr.val === val) {
        return curr;
      } else if (val < curr.val) {
        return findHelp(curr.left);
      } else {
        return findHelp(curr.right);
      }
    }

    return findHelp(this.root);
  }

  /** dfsPreOrder(): Traverse the array using pre-order DFS.
   * Return an array of visited nodes. */

  dfsPreOrder() {
    const nodes = [];
    function traverse(node) {
      nodes.push(node.val);
      if (node.left) traverse(node.left);
      if (node.right) traverse(node.right);
    }
    traverse(this.root);
    return nodes;
  }

  /** dfsInOrder(): Traverse the array using in-order DFS.
   * Return an array of visited nodes. */

  dfsInOrder() {
    const nodes = [];

    function traverse(node) {
      if (node.left) traverse(node.left);
      nodes.push(node.val);
      if (node.right) traverse(node.right);
    }
    traverse(this.root);
    return nodes;
  }

  /** dfsPostOrder(): Traverse the array using post-order DFS.
   * Return an array of visited nodes. */

  dfsPostOrder() {
    const nodes = [];

    function traverse(node) {
      if (node.left) traverse(node.left);
      if (node.right) traverse(node.right);
      nodes.push(node.val);
    }
    traverse(this.root);
    return nodes;
  }

  /** bfs(): Traverse the array using BFS.
   * Return an array of visited nodes. */

  bfs() {
    const nodes = [];
    const toGo = [];

    function traverse(node) {
      nodes.push(node.val);
      if (node.left) toGo.push(node.left);
      if (node.right) toGo.push(node.right);
      if (toGo.length > 0) traverse(toGo.shift());
    }
    traverse(this.root);
    return nodes;
  }

  /** Further Study!
   * remove(val): Removes a node in the BST with the value val.
   * Returns the removed node. */

  remove(val) {
    function removeNode(node, val) {
      if (node === null) return null;

      if (val < node.val) {
        node.left = removeNode(node.left, val);
        return node;
      } else if (val > node.val) {
        node.right = removeNode(node.right, val);
        return node;
      } else {
        if (node.right === null && node.left === null) return null;

        if (node.left === null) return node.right;
        if (node.right === null) return node.left;

        let successor = node.right;
        while (successor.left !== null) {
          successor = successor.left;
        }

        node.val = successor.val;

        node.right = removeNode(node.right, successor.val);

        return node;
      }
    }
    this.root = removeNode(this.root, val);
    return this;
  }

  /** Further Study!
   * isBalanced(): Returns true if the BST is balanced, false otherwise. */

  isBalanced() {
    function helper(node) {
      if (!node) return { height: 0, balanced: true };

      const left = helper(node.left);
      const right = helper(node.right);

      const balanced =
        left.balanced &&
        right.balanced &&
        Math.abs(left.height - right.height) <= 1;

      const height = Math.max(left.height, right.height) + 1;

      return { height, balanced };
    }
    return helper(this.root).balanced;
  }

  /** Further Study!
   * findSecondHighest(): Find the second highest value in the BST, if it exists.
   * Otherwise return undefined. */

  findSecondHighest() {
    if (!this.root || (!this.root.left && !this.root.right)) return undefined;

    let curr = this.root;
    let parent = null;

    while (curr.right) {
      parent = curr;
      curr = curr.right;
    }

    if (curr.left) {
      let temp = curr.left;
      while (temp.right) {
        temp = temp.right;
      }
      return temp.val;
    } else {
      return parent.val;
    }
  }
}
module.exports = BinarySearchTree;
