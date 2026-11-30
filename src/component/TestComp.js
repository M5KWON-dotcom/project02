import { useReducer } from "react";


function reducer(state,action){
   // if(action.type==="INCREASE"){
    //    return state + action.data
   // }else if(action.type==="DECREASE"){
   //     return state - action.data
   // }
   switch(action.type){
    case"+":
    return state + action.data;
   
    case"-":
    return state - action.data;
    default:
    return 0;
   }
}
function TestComp(){

    const [count,dispatch] =useReducer(reducer,0);
    //setCount 사용하지않음
    //dispatch 상태변화 촉발 함수, 0 초기값
return(
    <div>
        <div>
            <h4>{count}</h4>
        </div>
        <div>
            <button onClick={()=>dispatch({type:"INCREASE",data:1})}>+</button>
            <button onClick={()=>dispatch({type:"DECREASE",data:1})}>-</button>
            <button onClick={()=>dispatch({type:"0",data:1})}>초기화</button>
        </div>

    </div>
)
}

export default TestComp;