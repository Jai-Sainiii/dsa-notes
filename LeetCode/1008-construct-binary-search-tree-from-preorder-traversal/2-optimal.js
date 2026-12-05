    let pre = 0;

    function solve(ub){
        if(preorder[pre] > ub || pre >= preorder.length) return null;

        let node = new TreeNode(preorder[pre++]);
        node.left = solve(node.val);
        node.right = solve(ub);

        return node;
    }

    return solve(Infinity);
