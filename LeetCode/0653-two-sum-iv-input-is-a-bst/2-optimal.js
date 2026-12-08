    if(!root.left && !root.right) return false;
    let next = [];
    let before = [];

    function push(node, flag){
        while(node){
            if(flag){
                next.push(node);
                node = node.left;
            }else{
                before.push(node);
                node = node.right;
            }
        }
    }

    function nextPush(flag){
        if(flag){
            let node = next.pop();
            let curr = node.right;
            if(curr) {
                push(curr, flag);
            }
            return node.val;
        }else{
            let node = before.pop();
            let curr = node.left;
            if(curr) {
                push(curr, flag);
            }
            return node.val;
        }
    }

    push(root, true);
    push(root, false);
    let i = nextPush(true);
    let j = nextPush(false);
    while(i !== null && j !== null && i !== j){
        if(i + j === k) return true;
        if((i + j) < k) i = nextPush(true);
        else j = nextPush(false);
    }
    return false;
