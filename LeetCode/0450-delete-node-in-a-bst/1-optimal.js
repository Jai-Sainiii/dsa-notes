    if(!root) return root;
    if(root.val === key) return helper(root);

    let dummy = root;
    while(root){
        if(key < root.val){
            if(root.left && root.left.val === key) root.left = helper(root.left);
            else root = root.left;
        }else{
            if(root.right && root.right.val === key) root.right = helper(root.right);
            else root = root.right;
        }
    }

    function helper(node){
        if(!node.left) return node.right;
        else if(!node.right) return node.left;

        let rightTree = node.right;
        let leftRightestNode = findRight(node.left);
        leftRightestNode.right = rightTree;
        node.right = null;
        return node.left;
    }

    function findRight(node){
        while(node.right){
            node = node.right;
        }
        return node;
    }

    return dummy;
