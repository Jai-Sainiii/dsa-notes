# 98. Validate Binary Search Tree

**Platform:** LeetCode · **Difficulty:** Medium · **Problem:** [leetcode.com/problems/validate-binary-search-tree](https://leetcode.com/problems/validate-binary-search-tree/)

**Tags:** `Tree` `Depth-First Search` `Binary Search Tree` `Binary Tree`

## Problem

Given the `root` of a binary tree, *determine if it is a valid binary search tree (BST)*.

A **valid BST** is defined as follows:

-   The left subtree of a node contains only nodes with keys **strictly less than** the node's key.
-   The right subtree of a node contains only nodes with keys **strictly greater than** the node's key.
-   Both the left and right subtrees must also be binary search trees.

**Example 1:**

![](https://assets.leetcode.com/uploads/2020/12/01/tree1.jpg)

```
Input: root = [2,1,3]
Output: true
```

**Example 2:**

![](https://assets.leetcode.com/uploads/2020/12/01/tree2.jpg)

```
Input: root = [5,1,4,null,null,3,6]
Output: false
Explanation: The root node's value is 5 but its right child's value is 4.
```

**Constraints:**

-   The number of nodes in the tree is in the range `[1, 10^4]`.
-   `-2^31 <= Node.val <= 2^31 - 1`

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Optimal | O(n) | O(n) for auxilary stack space // O(1) |

### 1. Optimal

We just have to explore the BST if it is a BST or not... we will explore the whole tree with a range like what is the minimum and maximum range for the node... initially it is minimum value and maximum value of int then if we go left then the node.val will be maximum and if we go the right then the node.val will be minimum so in that we can check that the node's value is in the range and hence we can it is a BST or not...

**Time:** O(n) · **Space:** O(n) for auxilary stack space // O(1)

```javascript
    function solve(node, min, max){
        if(!node) return true;
        if(node.val <= min || node.val >= max) return false;

        return (solve(node.left, min, node.val) && solve(node.right, node.val, max));
    }

    return solve(root, -Infinity, Infinity);
```

Source: [`1-optimal.js`](./1-optimal.js)

---

<sub>Saved with AlgoNotes</sub>
