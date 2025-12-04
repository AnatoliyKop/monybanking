import {useSelector} from "react-redux";

const Balance = () => {
  // const {balance}= useSyncExternalStore(aitStore.subscribe,aitStore.getState) //более сырой хук , он перерисоивавает весь стор если изменился хоть один элемент
    const balance= useSelector(state => state.balance)// перерисует только тот компонент который изменился оптимизирован и рекомендуется
    return (
        <div>
            <h1>Bank BANK</h1>
            <h2>Balance =  {balance}</h2>

        </div>
    );
};

export default Balance;