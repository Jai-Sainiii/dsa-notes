# 547. Number of Provinces

**Platform:** LeetCode · **Difficulty:** Medium · **Problem:** [leetcode.com/problems/number-of-provinces](https://leetcode.com/problems/number-of-provinces/)

**Tags:** `Depth-First Search` `Breadth-First Search` `Union-Find` `Graph Theory`

## Problem

There are `n` cities. Some of them are connected, while some are not. If city `a` is connected directly with city `b`, and city `b` is connected directly with city `c`, then city `a` is connected indirectly with city `c`.

A **province** is a group of directly or indirectly connected cities and no other cities outside of the group.

You are given an `n x n` matrix `isConnected` where `isConnected[i][j] = 1` if the `i^th` city and the `j^th` city are directly connected, and `isConnected[i][j] = 0` otherwise.

Return *the total number of **provinces***.

**Example 1:**

![](https://assets.leetcode.com/uploads/2020/12/24/graph1.jpg)

```
Input: isConnected = [[1,1,0],[1,1,0],[0,0,1]]
Output: 2
```

**Example 2:**

![](https://assets.leetcode.com/uploads/2020/12/24/graph2.jpg)

```
Input: isConnected = [[1,0,0],[0,1,0],[0,0,1]]
Output: 3
```

**Constraints:**

-   `1 <= n <= 200`
-   `n == isConnected.length`
-   `n == isConnected[i].length`
-   `isConnected[i][j]` is `1` or `0`.
-   `isConnected[i][i] == 1`
-   `isConnected[i][j] == isConnected[j][i]`

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Optimal | O(n) | O(n) for visited array & rec stack space |

### 1. Optimal

Go every city and find by dfs that if it is connect or not with another and mark them visited...

**Time:** O(n) · **Space:** O(n) for visited array & rec stack space

```javascript
var findCircleNum = function(isConnected) {
    let size = isConnected.length;
    let vis = new Map();
    let count = 0;

    function dfs(node){
        vis.set(node, true);

        for(let j = 0; j < size; j++){
            if(isConnected[node][j] === 1 && !vis.has(j)){
                dfs(j);
            }
        }
    }

    
    for(let i = 0; i < size; i++){
        if(!vis.has(i)){
            count++;
            dfs(i);
        }
    }

    return count;
};
```

Source: [`1-optimal.js`](./1-optimal.js)

---

<sub>Saved with AlgoNotes</sub>
