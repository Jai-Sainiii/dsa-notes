    while(root){
        let val = root.val;
        if(p.val < val && q.val < val){
            root = root.left;
            continue;
        }
        if(p.val > val && q.val > val){
            root = root.right;
            continue;
        }
        break;
    }

    return root;
