import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from "react-redux";
import {aitStore} from "./app/aitStore.js";


createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Provider store={aitStore}>
            <App/>
        </Provider>
    </StrictMode>,
)
