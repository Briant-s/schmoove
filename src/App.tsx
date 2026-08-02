import { Route, Routes } from "react-router";
import {
  MainDash,
  MainInsights,
  LoginPage,
  RegisPage,
  Callback,
} from "./pages";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="login" element={<LoginPage />} />
      <Route path="/registration" element={<RegisPage />} />
      <Route path="/callback" element={<Callback />} />
      <Route path="me" element={<ProtectedRoute />}>
        <Route path="home" element={<MainDash />} />
        <Route path="sound-trail" element={<MainInsights />} />
      </Route>
    </Routes>
  );
}

export default App;
