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
