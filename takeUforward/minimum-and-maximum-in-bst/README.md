# Minimum and Maximum in BST

**Platform:** takeUforward · **Problem:** [takeuforward.org/practice/dsa/minimum-and-maximum-in-bst](https://takeuforward.org/practice/dsa/minimum-and-maximum-in-bst)

**Tags:** `Binary Search Trees`

## Problem

You are given the root of a Binary Search Tree (BST) containing integer values.

Your task is to find the minimum and maximum values present in the BST.

In a Binary Search Tree:

-   All values in the left subtree of a node are smaller than the node's value.
-   All values in the right subtree of a node are greater than the node's value.

Return the minimum and maximum values present in the BST, as a 2-element array/list, where the first element is the minimum value and the second element is the maximum value:

### Example 1

![](https://static.takeuforward.org/content/1790436972_Du_S-krr.webp)

**Input:** root = [8, 3, 12, 1, 6, 10, 14]

**Output:** [1, 14]

**Explanation:**The smallest value in the BST is 1, and the largest value is 14. Therefore, the answer is [1, 14].

### Example 2

![](https://static.takeuforward.org/content/1790436998_QgSY5PcH.webp)

**Input:** root = [20, 10, 30, 5, 15, 25, 40, null, 7]

**Output:** [5, 40]

**Explanation:** Following the leftmost path gives the minimum value 5, while following the rightmost path gives the maximum value 40. Therefore, the answer is [5, 40].

### Constraints

-   1 <= number of nodes <= 10^5
-   -10^9 <= Node.val <= 10^9
-   All node values are unique.
-   The given tree is a valid Binary Search Tree.

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Optimal | O(log n) for min + O(log n) for max | O(1) |

### 1. Optimal

Simple...

**Time:** O(log n) for min + O(log n) for max · **Space:** O(1)

```javascript
        let min = 10e9+1, max = -(10e9-1);
        let node = root;
        while(node){
            if(node.val < min) min = node.val;
            if(node.left){
                node = node.left;
                continue;
            }else node = node.right;
        }
        while(root){
            if(root.val > max) max = root.val;
            if(root.right) {
                root = root.right;
                continue;
            }else root = root.left;
        }

        return [min, max];
```

Source: [`1-optimal.js`](./1-optimal.js)

---

<sub>Saved with AlgoNotes</sub>
