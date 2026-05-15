import { createRoot } from "react-dom/client";
import "./index.css";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store.jsx";
import App from "./app.jsx";
// import store from "./app/store.jsx";


ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>,
);
