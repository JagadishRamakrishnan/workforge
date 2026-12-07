import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";

import Home from "./pages/Home";
import SmoothScroll from "./component/SmoothScroll.jsx";
import Navigation from "./component/Navigation.jsx";
import ScrollRestoration from "./component/ScrollRestoration.jsx";

export default function App() {
  return (
    <Router>
      <ScrollRestoration />
      <Routes>
        <Route
          path="/*"
          element={
            <>
              <Navigation bg="transparent" />
              <SmoothScroll>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </SmoothScroll>
            </>
          }
        />
      </Routes>
    </Router>
  );
}
