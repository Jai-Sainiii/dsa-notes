# 653. Two Sum IV - Input is a BST

**Platform:** LeetCode · **Difficulty:** Easy · **Problem:** [leetcode.com/problems/two-sum-iv-input-is-a-bst](https://leetcode.com/problems/two-sum-iv-input-is-a-bst/)

**Tags:** `Hash Table` `Two Pointers` `Tree` `Depth-First Search` `Breadth-First Search` `Binary Search Tree` `Binary Tree`

## Problem

Given the `root` of a binary search tree and an integer `k`, return `true` *if there exist two elements in the BST such that their sum is equal to* `k`, *or* `false` *otherwise*.

**Example 1:**

![](https://assets.leetcode.com/uploads/2020/09/21/sum_tree_1.jpg)

```
Input: root = [5,3,6,2,4,null,7], k = 9
Output: true
```

**Example 2:**

![](https://assets.leetcode.com/uploads/2020/09/21/sum_tree_2.jpg)

```
Input: root = [5,3,6,2,4,null,7], k = 28
Output: false
```

**Constraints:**

-   The number of nodes in the tree is in the range `[1, 10^4]`.
-   `-10^4 <= Node.val <= 10^4`
-   `root` is guaranteed to be a **valid** binary search tree.
-   `-10^5 <= k <= 10^5`

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Brute force | O(n) for inorder + O(n) for finding | O(n) for inorder store. |
| 2 | Optimal | O(n) | O(H) for stack space |

### 1. Brute force

Find inorder then find sum with left and right pointer..

**Time:** O(n) for inorder + O(n) for finding · **Space:** O(n) for inorder store.

```javascript
    if(!root.left && !root.right) return false;
    let inorder = [];
    function solve(node){
        if(!node) return;
        solve(node.left);
        inorder.push(node.val);
        solve(node.right);
    }
    solve(root);

    let left = 0, right = inorder.length-1;
    while(left < right){
        let sum = inorder[left] + inorder[right];
        if(sum === k) return true;
        if(sum < k) left++;
        else right--;
    }
    return false;
```

Source: [`1-brute-force.js`](./1-brute-force.js)

### 2. Optimal

Just like did in BST iterator only store the left and right h first then match if true then return true and if not then false with the help of two pointers... other things will be handled by next and before functions...

**Time:** O(n) · **Space:** O(H) for stack space

```javascript
    if(!root.left && !root.right) return false;
    let next = [];
    let before = [];

    function push(node, flag){
        while(node){
            if(flag){
                next.push(node);
                node = node.left;
            }else{
                before.push(node);
                node = node.right;
            }
        }
    }

    function nextPush(flag){
        if(flag){
            let node = next.pop();
            let curr = node.right;
            if(curr) {
                push(curr, flag);
            }
            return node.val;
        }else{
            let node = before.pop();
            let curr = node.left;
            if(curr) {
                push(curr, flag);
            }
            return node.val;
        }
    }

    push(root, true);
    push(root, false);
    let i = nextPush(true);
    let j = nextPush(false);
    while(i !== null && j !== null && i !== j){
        if(i + j === k) return true;
        if((i + j) < k) i = nextPush(true);
        else j = nextPush(false);
    }
    return false;
```

Source: [`2-optimal.js`](./2-optimal.js)

---

<sub>Saved with AlgoNotes</sub>
