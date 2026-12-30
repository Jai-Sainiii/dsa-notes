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
