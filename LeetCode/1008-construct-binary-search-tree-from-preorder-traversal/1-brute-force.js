    function solve(preorder, start, end){
        if(start > end) return null;

        let node = new TreeNode(preorder[start]);
        let leftNums = cal(start, end);
        
        node.left = solve(preorder, start+1, start + leftNums);
        node.right = solve(preorder, start + leftNums + 1, end);

        return node;
    }

    function cal(start, end){
        let base = preorder[start];
        let left = start+1;
        while(left <= end){
            if(base > preorder[left]){
                left++;
            }else break;
        }
        return left - start - 1;
    }

    return solve(preorder, 0, preorder.length-1);
