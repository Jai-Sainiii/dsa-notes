    let count = 0, ans = -1;
    function solve(node){
        if(node === null || count >= k) return;

        solve(node.left);
        count++;
        if(count === k) ans = node.val;
        solve(node.right);
    }
    solve(root);

    return ans;
