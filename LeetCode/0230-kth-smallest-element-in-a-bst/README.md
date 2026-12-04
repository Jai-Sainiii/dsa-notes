# 230. Kth Smallest Element in a BST

**Platform:** LeetCode · **Difficulty:** Medium · **Problem:** [leetcode.com/problems/kth-smallest-element-in-a-bst](https://leetcode.com/problems/kth-smallest-element-in-a-bst/)

**Tags:** `Tree` `Depth-First Search` `Binary Search Tree` `Binary Tree`

## Problem

Given the `root` of a binary search tree, and an integer `k`, return *the* `k^th` *smallest value (**1-indexed**) of all the values of the nodes in the tree*.

**Example 1:**

![](https://assets.leetcode.com/uploads/2021/01/28/kthtree1.jpg)

```
Input: root = [3,1,4,null,2], k = 1
Output: 1
```

**Example 2:**

![](https://assets.leetcode.com/uploads/2021/01/28/kthtree2.jpg)

```
Input: root = [5,3,6,2,4,null,null,1], k = 3
Output: 3
```

**Constraints:**

-   The number of nodes in the tree is `n`.
-   `1 <= k <= n <= 10^4`
-   `0 <= Node.val <= 10^4`

**Follow up:** If the BST is modified often (i.e., we can do insert and delete operations) and you need to find the kth smallest frequently, how would you optimize?

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Optimal | O(n - k) | O(n) auxillary recursive stack space |

### 1. Optimal

Follow inorder traversal and when you find a node just say count++ until you reach the count === k then finally you got the kth smallest value so you return from there...

**Time:** O(n - k) · **Space:** O(n) auxillary recursive stack space

```javascript
    let count = 0, ans = -1;
    function solve(node){
        if(node === null || count >= k) return;

        solve(node.left);
        count++;
        if(count === k) ans = node.val;
        solve(node.right);
    }
    solve(root);

    return ans;
```

Source: [`1-optimal.js`](./1-optimal.js)

---

<sub>Saved with AlgoNotes</sub>
