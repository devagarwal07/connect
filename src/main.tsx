
import ReactDOM from "react-dom/client";
import APP from "./APP";
import { BrowserRouter } from "react-router-dom";


ReactDOM.createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <APP />
    </BrowserRouter>
)