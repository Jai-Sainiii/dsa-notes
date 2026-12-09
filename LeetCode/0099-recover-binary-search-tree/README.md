# 99. Recover Binary Search Tree

**Platform:** LeetCode · **Difficulty:** Medium · **Problem:** [leetcode.com/problems/recover-binary-search-tree](https://leetcode.com/problems/recover-binary-search-tree/)

**Tags:** `Tree` `Depth-First Search` `Binary Search Tree` `Binary Tree`

## Problem

You are given the `root` of a binary search tree (BST), where the values of **exactly** two nodes of the tree were swapped by mistake. *Recover the tree without changing its structure*.

**Example 1:**

![](https://assets.leetcode.com/uploads/2020/10/28/recover1.jpg)

```
Input: root = [1,3,null,null,2]
Output: [3,1,null,null,2]
Explanation: 3 cannot be a left child of 1 because 3 > 1. Swapping 1 and 3 makes the BST valid.
```

**Example 2:**

![](https://assets.leetcode.com/uploads/2020/10/28/recover2.jpg)

```
Input: root = [3,1,4,null,null,2]
Output: [2,1,4,null,null,3]
Explanation: 2 cannot be in the right subtree of 3 because 2 < 3. Swapping 2 and 3 makes the BST valid.
```

**Constraints:**

-   The number of nodes in the tree is in the range `[2, 1000]`.
-   `-2^31 <= Node.val <= 2^31 - 1`

**Follow up:** A solution using `O(n)` space is pretty straight-forward. Could you devise a constant `O(1)` space solution?

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Brute force | O(n) + O(n log n) for sorting + O(n) for traverse again | O(n) for storing inorder |
| 2 | Optimal | O(n) | O(1) |

### 1. Brute force

**Time:** O(n) + O(n log n) for sorting + O(n) for traverse again · **Space:** O(n) for storing inorder

```javascript
    let inorder = [];
    function in_order(node){
        if(!node) return;
        in_order(node.left);
        inorder.push(node.val);
        in_order(node.right);
    }
    let curr = root;
    in_order(curr);
    inorder.sort((a,b) => a-b);

    let ptr = 0;
    function solve(root){
        if(!root) return;
        solve(root.left);
        if(root.val !== inorder[ptr]) root.val = inorder[ptr];
        ptr++;
        solve(root.right);
    }
    solve(root);
```

Source: [`1-brute-force.js`](./1-brute-force.js)

### 2. Optimal

The key observation is find the faulty first node then mark the prev first and root to last because maybe both are faulty ones then find for another if present then mark it last... In the end swap...

**Time:** O(n) · **Space:** O(1)

```javascript
    let first = null, last = null, prev = null;
    function solve(root){
        if(!root) return;
        solve(root.left)
        if(prev && (root.val < prev.val)){
            if(!first){
                first = prev;
                last = root;
            }
            else{
                last = root;
            }
        }
        prev = root;
        solve(root.right);
    }
    solve(root);

    let temp = first.val;
    if(first && last) {
        first.val = last.val;
        last.val = temp;
    }
```

Source: [`2-optimal.js`](./2-optimal.js)

---

<sub>Saved with AlgoNotes</sub>
