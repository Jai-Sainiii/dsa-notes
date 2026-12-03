    if(!root) return new TreeNode(val);
    let curr = root;
    let newNode = new TreeNode(val);
    while(curr){
        if(val < curr.val){
            if(curr.left) curr = curr.left;
            else{
                curr.left = newNode;
                break;
            }
        }else{
            if(curr.right) curr = curr.right;
            else{
                curr.right = newNode;
                break;
            }
        }
    }
    return root;
