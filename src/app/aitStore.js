import {createStore} from "redux";

export const DEPOSIT = "DEPOSIT"
export const WITHDRAW = "WITHDRAW"

const initialState = {
    balance: 0
}

const accountReducer = (state=initialState, action) => {
    switch (action.type) {
        case DEPOSIT:
            return {...state, balance: state.balance + action.payload}
        case WITHDRAW:
            return {...state, balance: state.balance < action.payload ?state.balance : state.balance-action.payload}
        default :
            return state
    }

}

export const aitStore = createStore(accountReducer,initialState)