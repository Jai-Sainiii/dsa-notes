# Largest BST Subtree

**Platform:** GeeksforGeeks · **Difficulty:** Hard · **Problem:** [www.geeksforgeeks.org/problems/largest-bst/1](https://www.geeksforgeeks.org/problems/largest-bst/1)

**Tags:** `Binary Search Tree` `Binary Tree` `Sorting`

## Problem

Given the root of a binary tree, find the size of the largest subtree that is also a Binary Search Tree (BST). A subtree is considered a BST if, for every node in the subtree:

All nodes in its left subtree have values less than the node's value.
All nodes in its right subtree have values greater than the node's value.
The subtree contains no duplicate values.
Return the number of nodes in the largest BST subtree.

Note: The size of a subtree is the total number of nodes it contains.

Examples :

Input: root = [5, 2, 4, 1, 3]

Output: 3
Explanation:The following sub-tree is a BST of size 3

Input: root = [6, 7, 3, N, 2, 2, 4]

Output: 3
Explanation: The following sub-tree is a BST of size 3:

Constraints:

1 ≤ size of binary tree, Node.data ≤ 10^5

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Optimal | O(n) | O(1) |

### 1. Optimal

Just do a postorder so that we can get if left and right is valid then compare with root so that we knew that we are standing at a valid bst... return size, min  and max so that we can compare for a valid bst...

**Time:** O(n) · **Space:** O(1)

```javascript
        function solve(node){
            if(!node) return [0, Infinity, -Infinity];
            
            let left = solve(node.left);
            let right = solve(node.right);
            
            if(left[2] < node.data && node.data < right[1]){
                return [left[0] + right[0] + 1, Math.min(node.data, left[1]), Math.max(node.data, right[2])];
            }
            
            return [Math.max(left[0], right[0]), -Infinity, Infinity];
            
        }
        
        return solve(root)[0];
```

Source: [`1-optimal.js`](./1-optimal.js)

---

<sub>Saved with AlgoNotes</sub>
