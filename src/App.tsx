// src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CupolaView from "./pages/CupolaView/App";
import Microgravity from "./pages/Microactivity/Microgravity.jsx";
import Home from "./pages/Home/Home.jsx";
import Benefits from "./pages/Benefits/Benefits.jsx";
import ChatBot from './components/ChatBot';
import Simulator from './pages/Simulador/Simulador.jsx';

export default function App() {
  // Verificas si el componente Home existe
  const DefaultPage = typeof Home === "function" ? Home : CupolaView;
  return (
    <BrowserRouter>
    <div
          style={{
            minHeight: '100vh',
            width: '100%',
            margin: 0,
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            background: '#000',
            overflowX: 'hidden',
          }}
        >
        <div>
        <Routes>
          <Route path="/" element={<DefaultPage />} />
          <Route path="/cupola" element={<CupolaView />} />
          <Route path="/microgravity" element={<Microgravity />} />
          <Route path="/benefits" element={<Benefits/>} />
          <Route path="/simulador" element={<Simulator />} />
        </Routes>
        </div>
        <ChatBot />
      </div>

    </BrowserRouter>
  );
}
