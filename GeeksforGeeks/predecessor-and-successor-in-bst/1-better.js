        let pred = null, suc = null;
        
        function solve(root){
            if(root === null) return;
            
            solve(root.left);
            if(root.data < key) pred = root;
            else if(root.data > key && suc === null) suc = root;
            solve(root.right);
            
        }
        
        solve(root);
        
        return [pred, suc];
