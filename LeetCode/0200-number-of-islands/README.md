# 200. Number of Islands

**Platform:** LeetCode · **Difficulty:** Medium · **Problem:** [leetcode.com/problems/number-of-islands](https://leetcode.com/problems/number-of-islands/)

**Tags:** `Array` `Depth-First Search` `Breadth-First Search` `Union-Find` `Matrix`

## Problem

Given an `m x n` 2D binary grid `grid` which represents a map of `'1'`s (land) and `'0'`s (water), return *the number of islands*.

An **island** is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.

**Example 1:**

```
Input: grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]
Output: 1
```

**Example 2:**

```
Input: grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]
Output: 3
```

**Constraints:**

-   `m == grid.length`
-   `n == grid[i].length`
-   `1 <= m, n <= 300`
-   `grid[i][j]` is `'0'` or `'1'`.

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Optimal | O(n^2) + O(n^2 * 9) | O(n^2) for vis + O(n^2) for que |

### 1. Optimal

Go to every row&col and find if there were the starting point of island and trace the island by bfs/dfs to the end in all 4 directions...

**Time:** O(n^2) + O(n^2 * 9) · **Space:** O(n^2) for vis + O(n^2) for que

```javascript
function bfs(row, col){
        vis[row][col] = 1;
        let que = [];
        que.push([row, col]);
        let front = 0;
        
        let delrow = [0, -1, 0, 1];
        let delcol = [-1, 0, 1, 0];

        while(front < que.length){
            let [row, col] = que[front++];

            for(let i = 0; i <= 4; i++){
                
                let nrow = row + delrow[i];
                let ncol = col + delcol[i];

                if(nrow >= 0 && nrow < n && ncol >= 0 && ncol < m && grid[nrow][ncol] === "1" && !vis[nrow][ncol]){
                    vis[nrow][ncol] = 1;
                    que.push([nrow, ncol]);
                }
                
            }
        }
    }

    let n = grid.length;
    let m = grid[0].length;
    let vis = Array.from({length: n}, () => Array(m).fill(0));
    let cnt = 0;

    for(let row = 0; row < n; row++){
        for(let col = 0; col < m; col++){
            if(!vis[row][col] && grid[row][col] === "1"){
                bfs(row, col);
                cnt++;
            }
        }
    }

    return cnt;
```

Source: [`1-optimal.js`](./1-optimal.js)

---

<sub>Saved with AlgoNotes</sub>
