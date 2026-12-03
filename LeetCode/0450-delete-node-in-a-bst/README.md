# 450. Delete Node in a BST

**Platform:** LeetCode · **Difficulty:** Medium · **Problem:** [leetcode.com/problems/delete-node-in-a-bst](https://leetcode.com/problems/delete-node-in-a-bst/)

**Tags:** `Tree` `Binary Search Tree` `Binary Tree`

## Problem

Given a root node reference of a BST and a key, delete the node with the given key in the BST. Return *the **root node reference** (possibly updated) of the BST*.

Basically, the deletion can be divided into two stages:

1.  Search for a node to remove.
2.  If the node is found, delete the node.

**Example 1:**

![](https://assets.leetcode.com/uploads/2020/09/04/del_node_1.jpg)

```
Input: root = [5,3,6,2,4,null,7], key = 3
Output: [5,4,6,2,null,null,7]
Explanation: Given key to delete is 3. So we find the node with value 3 and delete it.
One valid answer is [5,4,6,2,null,null,7], shown in the above BST.
Please notice that another valid answer is [5,2,6,null,4,null,7] and it's also accepted.
```

**Example 2:**

```
Input: root = [5,3,6,2,4,null,7], key = 0
Output: [5,3,6,2,4,null,7]
Explanation: The tree does not contain a node with value = 0.
```

**Example 3:**

```
Input: root = [], key = 0
Output: []
```

**Constraints:**

-   The number of nodes in the tree is in the range `[0, 10^4]`.
-   `-10^5 <= Node.val <= 10^5`
-   Each node has a **unique** value.
-   `root` is a valid binary search tree.
-   `-10^5 <= key <= 10^5`

**Follow up:** Could you solve it with time complexity `O(height of tree)`?

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Optimal | O(log n) for searching + O(log n) for deleting | O(1) |

### 1. Optimal

First of all we have to find the node which is the parent of the node which contains the key... Then we can transfer the node which contains the key to the helper function... helper function have a simple logic that take the right subtree then go the rightest part of the left subtree then attach the right subtree to the rightest node of the left subtree because it is simple that the rightest node of the left subtree is containing the max value of left subtree and right subtree of root node also contains the greater value then the left subtree so it is going to be perfect connect without optimized tree management...

**Time:** O(log n) for searching + O(log n) for deleting · **Space:** O(1)

```javascript
    if(!root) return root;
    if(root.val === key) return helper(root);

    let dummy = root;
    while(root){
        if(key < root.val){
            if(root.left && root.left.val === key) root.left = helper(root.left);
            else root = root.left;
        }else{
            if(root.right && root.right.val === key) root.right = helper(root.right);
            else root = root.right;
        }
    }

    function helper(node){
        if(!node.left) return node.right;
        else if(!node.right) return node.left;

        let rightTree = node.right;
        let leftRightestNode = findRight(node.left);
        leftRightestNode.right = rightTree;
        node.right = null;
        return node.left;
    }

    function findRight(node){
        while(node.right){
            node = node.right;
        }
        return node;
    }

    return dummy;
```

Source: [`1-optimal.js`](./1-optimal.js)

---

<sub>Saved with AlgoNotes</sub>
