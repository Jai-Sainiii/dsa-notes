        function solve(node){
            if(!node) return [0, Infinity, -Infinity];
            
            let left = solve(node.left);
            let right = solve(node.right);
            
            if(left[2] < node.data && node.data < right[1]){
                return [left[0] + right[0] + 1, Math.min(node.data, left[1]), Math.max(node.data, right[2])];
            }
            
            return [Math.max(left[0], right[0]), -Infinity, Infinity];
            
        }
        
        return solve(root)[0];
