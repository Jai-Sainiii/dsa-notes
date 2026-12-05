# predecessor-and-successor. Predecessor and Successor in BST

**Platform:** GeeksforGeeks · **Difficulty:** Medium · **Problem:** [www.geeksforgeeks.org/problems/predecessor-and-successor/1](https://www.geeksforgeeks.org/problems/predecessor-and-successor/1)

**Tags:** `Binary Search Tree` `Tree`

## Problem

Given a Binary Search Tree (BST) and an integer key, find the inorder predecessor and inorder successor of the given key.

The inorder predecessor is the node with the largest value smaller than the given key.
The inorder successor is the node with the smallest value greater than the given key.
If the predecessor or successor does not exist, return NULL for that position.

Note: The key may or may not be present in the BST.

Examples :

Input: root = [50, 30, 70, 20, 40, 60, 80], key = 65

Output: [60, 70]
Explanation: In the given BST the inorder predecessor of 65 is 60 and inorder successor of 65 is 70.

Input: root = [8, 1, 9, N, 4, N, 10, 3], key = 8
 
Output: [4, 9]
Explanation: In the given BST the inorder predecessor of 8 is 4 and inorder successor of 8 is 9.

Constraints: 
1 ≤ no. of nodes ≤ 105
0 ≤ node->data ≤ 106
1 ≤ key ≤ 106

Constraints:

1 ≤ size of binary tree ≤ 105
0 ≤ Node.data ≤ 106
1 ≤ key ≤ 106

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Better | O(n) | O(n) for auxilary stack space // O(1) |
| 2 | Optimal | O(H) | O(1) |

### 1. Better

**Time:** O(n) · **Space:** O(n) for auxilary stack space // O(1)

```javascript
        let pred = null, suc = null;
        
        function solve(root){
            if(root === null) return;
            
            solve(root.left);
            if(root.data < key) pred = root;
            else if(root.data > key && suc === null) suc = root;
            solve(root.right);
            
        }
        
        solve(root);
        
        return [pred, suc];
```

Source: [`1-better.js`](./1-better.js)

### 2. Optimal

**Time:** O(H) · **Space:** O(1)

```javascript
        let pred = null, suc = null;
        let predRun = root, sucRun = root;
        
        while(predRun){
            if(predRun.data >= key) predRun = predRun.left;
            else {
                pred = predRun;
                predRun = predRun.right;
            }
        }
        
        while(sucRun){
            if(sucRun.data <= key) sucRun = sucRun.right;
            else{
                suc = sucRun;
                sucRun = sucRun.left;
            }
        }
        
        
        
        return [pred, suc];
```

Source: [`2-optimal.js`](./2-optimal.js)

---

<sub>Saved with AlgoNotes</sub>
