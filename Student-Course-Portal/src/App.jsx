import {  BrowserRouter,  Routes,  Route,} from "react-router-dom";

import Login from "./page/Login";
import Dashboard from "./page/Dashboard";
import ProtectedRoute from "./routes/ProtecedRoutes";
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;