    let first = null, last = null, prev = null;
    function solve(root){
        if(!root) return;
        solve(root.left)
        if(prev && (root.val < prev.val)){
            if(!first){
                first = prev;
                last = root;
            }
            else{
                last = root;
            }
        }
        prev = root;
        solve(root.right);
    }
    solve(root);

    let temp = first.val;
    if(first && last) {
        first.val = last.val;
        last.val = temp;
    }
