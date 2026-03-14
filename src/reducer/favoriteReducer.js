 export  const favoriteReducer=(state, action)=>{
    switch (action.type) {
        case "like":
            return  !state;
               
        default:
            return state;
            
    }
 }