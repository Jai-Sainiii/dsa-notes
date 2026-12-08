    if(!root.left && !root.right) return false;
    let inorder = [];
    function solve(node){
        if(!node) return;
        solve(node.left);
        inorder.push(node.val);
        solve(node.right);
    }
    solve(root);

    let left = 0, right = inorder.length-1;
    while(left < right){
        let sum = inorder[left] + inorder[right];
        if(sum === k) return true;
        if(sum < k) left++;
        else right--;
    }
    return false;
