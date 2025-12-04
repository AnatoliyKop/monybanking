import {aitStore} from "../app/aitStore.js";
import {deposit, withdraw} from "../action/accauntAction.js";
import {useState} from "react";


const Operation = () => {
    const [sum, setSum] = useState(0)

    return (
        <div >
            <button onClick={() => aitStore.dispatch(withdraw(sum))}>Withdraw</button>

            <input type={"number"}
                   value={sum}
                   onChange={e => setSum(+e.target.value)}/>
            <button onClick={() => aitStore.dispatch(deposit(sum))}>
Deposit</button>

        </div>

    );
};

export default Operation;