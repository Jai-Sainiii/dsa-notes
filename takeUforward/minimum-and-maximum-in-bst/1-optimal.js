        let min = 10e9+1, max = -(10e9-1);
        let node = root;
        while(node){
            if(node.val < min) min = node.val;
            if(node.left){
                node = node.left;
                continue;
            }else node = node.right;
        }
        while(root){
            if(root.val > max) max = root.val;
            if(root.right) {
                root = root.right;
                continue;
            }else root = root.left;
        }

        return [min, max];
