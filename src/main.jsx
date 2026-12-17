import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";

import { store, loadSaved } from "./app/store";
import { loadUser } from "./services/auth";
import App from "./App";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

// Read data from JSON Server first, then show the app
Promise.all([loadUser(), loadSaved()])
  .then(() =>
    root.render(
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    )
  )
  .catch(() =>
    root.render(<h2>JSON Server start cheyyi: npm run server</h2>)
  );
