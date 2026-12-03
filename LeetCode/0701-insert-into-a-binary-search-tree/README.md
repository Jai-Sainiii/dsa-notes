# 701. Insert into a Binary Search Tree

**Platform:** LeetCode · **Difficulty:** Medium · **Problem:** [leetcode.com/problems/insert-into-a-binary-search-tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/)

**Tags:** `Tree` `Binary Search Tree` `Binary Tree`

## Problem

You are given the `root` node of a binary search tree (BST) and a `value` to insert into the tree. Return *the root node of the BST after the insertion*. It is **guaranteed** that the new value does not exist in the original BST.

**Notice** that there may exist multiple valid ways for the insertion, as long as the tree remains a BST after insertion. You can return **any of them**.

**Example 1:**

![](https://assets.leetcode.com/uploads/2020/10/05/insertbst.jpg)

```
Input: root = [4,2,7,1,3], val = 5
Output: [4,2,7,1,3,5]
Explanation: Another accepted tree is:
```

**Example 2:**

```
Input: root = [40,20,60,10,30,50,70], val = 25
Output: [40,20,60,10,30,50,70,null,null,25]
```

**Example 3:**

```
Input: root = [4,2,7,1,3,null,null,null,null,null,null], val = 5
Output: [4,2,7,1,3,5]
```

**Constraints:**

-   The number of nodes in the tree will be in the range `[0, 10^4]`.
-   `-10^8 <= Node.val <= 10^8`
-   All the values `Node.val` are **unique**.
-   `-10^8 <= val <= 10^8`
-   It's **guaranteed** that `val` does not exist in the original BST.

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Optimal | O(log n) | O(1) |

### 1. Optimal

The Simple solution is to put the new node into the leaf. Go to the leave where it can be placed and place it....

**Time:** O(log n) · **Space:** O(1)

```javascript
    if(!root) return new TreeNode(val);
    let curr = root;
    let newNode = new TreeNode(val);
    while(curr){
        if(val < curr.val){
            if(curr.left) curr = curr.left;
            else{
                curr.left = newNode;
                break;
            }
        }else{
            if(curr.right) curr = curr.right;
            else{
                curr.right = newNode;
                break;
            }
        }
    }
    return root;
```

Source: [`1-optimal.js`](./1-optimal.js)

---

<sub>Saved with AlgoNotes</sub>
