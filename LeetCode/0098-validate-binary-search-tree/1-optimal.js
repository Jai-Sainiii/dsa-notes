    function solve(node, min, max){
        if(!node) return true;
        if(node.val <= min || node.val >= max) return false;

        return (solve(node.left, min, node.val) && solve(node.right, node.val, max));
    }

    return solve(root, -Infinity, Infinity);
