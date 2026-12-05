        let pred = null, suc = null;
        let predRun = root, sucRun = root;
        
        while(predRun){
            if(predRun.data >= key) predRun = predRun.left;
            else {
                pred = predRun;
                predRun = predRun.right;
            }
        }
        
        while(sucRun){
            if(sucRun.data <= key) sucRun = sucRun.right;
            else{
                suc = sucRun;
                sucRun = sucRun.left;
            }
        }
        
        
        
        return [pred, suc];
