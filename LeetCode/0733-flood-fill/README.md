# 733. Flood Fill

**Platform:** LeetCode · **Difficulty:** Easy · **Problem:** [leetcode.com/problems/flood-fill](https://leetcode.com/problems/flood-fill/)

**Tags:** `Array` `Depth-First Search` `Breadth-First Search` `Matrix`

## Problem

You are given an image represented by an `m x n` grid of integers `image`, where `image[i][j]` represents the pixel value of the image. You are also given three integers `sr`, `sc`, and `color`. Your task is to perform a **flood fill** on the image starting from the pixel `image[sr][sc]`.

To perform a **flood fill**:

1.  Begin with the starting pixel and change its color to `color`.
2.  Perform the same process for each pixel that is **directly adjacent** (pixels that share a side with the original pixel, either horizontally or vertically) and shares the **same color** as the starting pixel.
3.  Keep **repeating** this process by checking neighboring pixels of the *updated* pixels and modifying their color if it matches the original color of the starting pixel.
4.  The process **stops** when there are **no more** adjacent pixels of the original color to update.

Return the **modified** image after performing the flood fill.

**Example 1:**

**Input:** `image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2`

**Output:** `[[2,2,2],[2,2,0],[2,0,1]]`

**Explanation:**

![](https://assets.leetcode.com/uploads/2021/06/01/flood1-grid.jpg)

From the center of the image with position `(sr, sc) = (1, 1)` (i.e., the red pixel), all pixels connected by a path of the same color as the starting pixel (i.e., the blue pixels) are colored with the new color.

Note the bottom corner is **not** colored 2, because it is not horizontally or vertically connected to the starting pixel.

**Example 2:**

**Input:** `image = [[0,0,0],[0,0,0]], sr = 0, sc = 0, color = 0`

**Output:** `[[0,0,0],[0,0,0]]`

**Explanation:**

The starting pixel is already colored with 0, which is the same as the target color. Therefore, no changes are made to the image.

**Constraints:**

-   `m == image.length`
-   `n == image[i].length`
-   `1 <= m, n <= 50`
-   `0 <= image[i][j], color < 2^16`
-   `0 <= sr < m`
-   `0 <= sc < n`

## Approaches

| # | Approach | Time | Space |
|---|---|---|---|
| 1 | Optimal | O(n) | O(1) //O(n) for recur stack space |

### 1. Optimal

DFS traversal to flood fill the color of neighbours horizontally and vertically...

**Time:** O(n) · **Space:** O(1) //O(n) for recur stack space

```javascript
    let m = image.length;
    let n = image[0].length;
    let stcolor = image[sr][sc];

    if(stcolor === color) return image;

    function solve(row, col){
        if(row < 0 || row >= m || col < 0 || col >= n || image[row][col] !== stcolor) return;

        image[row][col] = color;
        solve(row, col-1);
        solve(row-1, col);
        solve(row, col+1);
        solve(row+1, col);
    }

    solve(sr, sc);
    return image;
```

Source: [`1-optimal.js`](./1-optimal.js)

---

<sub>Saved with AlgoNotes</sub>
