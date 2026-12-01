        let min = root, max = root;
        while(min.left){
            min = min.left;
        }
        while(max.right){
            max = max.right;
        }

        return [min.val, max.val];
