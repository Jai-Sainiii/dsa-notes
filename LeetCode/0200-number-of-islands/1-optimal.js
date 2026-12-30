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
