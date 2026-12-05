# 1008. Construct Binary Search Tree from Preorder Traversal

**Platform:** LeetCode · **Difficulty:** Medium · **Problem:** [leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal](https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/)

**Tags:** `Array` `Stack` `Tree` `Binary Search Tree` `Monotonic Stack` `Binary Tree`

## Problem

Given an array of integers preorder, which represents the **preorder traversal** of a BST (i.e., **binary search tree**), construct the tree and return *its root*.

It is **guaranteed** that there is always possible to find a binary search tree with the given requirements for the given test cases.

A **binary search tree** is a binary tree where for every node, any descendant of `Node.left` has a value **strictly less than** `Node.val`, and any descendant of `Node.right` has a value **strictly greater than** `Node.val`.

A **preorder traversal** of a binary tree displays the value of the node first, then traverses `Node.left`, then traverses `Node.right`.

**Example 1:**

![](https://assets.leetcode.com/uploads/2019/03/06/1266.png)

```
Input: preorder = [8,5,1,7,10,12]
Output: [8,5,10,1,7,null,12]
```

**Example 2:**

```
Input: preorder = [1,3]
Output: [1,null,3]
```

**Constraints:**

-   `1 <= preorder.length <= 100`
-   `1 <= preorder[i] <= 1000`
-   All the values of `preorder` are **unique**.

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Brute force | O(n^2) | O(1) |
| 2 | Optimal | O(3n) | O(n) for auxilary stack space // O(1) |

### 1. Brute force

The intiution is simple that starting part will be root then left part is smaller than root and right is larger than root because it is a bst... first start from the starting 0 make a node which will be root then calculate the left part by taking the base of starting and store them, then pass the recursive call with new preorder of left part by passing start = start+1 & end will be calculated part of left then pass remaining on the right... In this way we will form entire tree....

**Time:** O(n^2) · **Space:** O(1)

```javascript
    function solve(preorder, start, end){
        if(start > end) return null;

        let node = new TreeNode(preorder[start]);
        let leftNums = cal(start, end);
        
        node.left = solve(preorder, start+1, start + leftNums);
        node.right = solve(preorder, start + leftNums + 1, end);

        return node;
    }

    function cal(start, end){
        let base = preorder[start];
        let left = start+1;
        while(left <= end){
            if(base > preorder[left]){
                left++;
            }else break;
        }
        return left - start - 1;
    }

    return solve(preorder, 0, preorder.length-1);
```

Source: [`1-brute-force.js`](./1-brute-force.js)

### 2. Optimal

The algo says carry a upperbound(ub) for comparing that if a node is placable or not because in bst [left < node < right], so by comparing this you can say that a node is placable or not... carry a pre pointer that points a current element to be placed and compare with ub so that node can be placed correctly... In this way we can form the entire tree...

**Time:** O(3n) · **Space:** O(n) for auxilary stack space // O(1)

```javascript
    let pre = 0;

    function solve(ub){
        if(preorder[pre] > ub || pre >= preorder.length) return null;

        let node = new TreeNode(preorder[pre++]);
        node.left = solve(node.val);
        node.right = solve(ub);

        return node;
    }

    return solve(Infinity);
```

Source: [`2-optimal.js`](./2-optimal.js)

## Notes

left in the end goes to the left part's 1 goes future so we have to return left - start - 1 in cal() funtion in brute solution....

---

<sub>Saved with AlgoNotes</sub>
