import {DEPOSIT, WITHDRAW} from "../app/aitStore.js";


export const deposit =(sum)=>({
    type: DEPOSIT,
    payload: sum
})
export const withdraw= (sum)=>({
    type:WITHDRAW,
    payload: sum
})