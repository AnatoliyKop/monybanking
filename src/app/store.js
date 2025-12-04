import {createStore} from "redux";

const defaultState = {
    cash:5
}
const reducer =(state=defaultState,action)=>{
    switch(action.type){
        case "ADD_CASH":
            return {...state,cash:state.cash+action.payload}
        case "DEL_CASH":
            if (state.cash===0){
                console.log("Invalid operation")
                return state
            }
return  {...state,cash:state.cash-action.payload}
        default:
            return state

    }
}
export const store=createStore(reducer)