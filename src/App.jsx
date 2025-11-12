import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import Inicio from "./pages/Inicio.jsx";
import Estrategias from "./pages/Estrategias.jsx";
import AcoesFIIs from "./pages/AcoesFIIs.jsx";
import GlobalCripto from "./pages/GlobalCripto.jsx";
import Preferencias from "./pages/Preferencias.jsx";
import Quiz from "./pages/Quiz.jsx";
import Calculadora from "./pages/Calculadora.jsx";
import Checklist from "./pages/Checklist.jsx";
import Pro from "./pages/Pro.jsx";

export default function App(){
  return (
    <Layout>
      <Routes>
        <Route path='/' element={<Navigate to='/inicio' replace />} />
        <Route path='/inicio' element={<Inicio/>} />
        <Route path='/estrategias' element={<Estrategias/>} />
        <Route path='/acoesfiis' element={<AcoesFIIs/>} />
        <Route path='/criptoglobal' element={<GlobalCripto/>} />
        <Route path='/preferencias' element={<Preferencias/>} />
        <Route path='/quiz' element={<Quiz/>} />
        <Route path='/calculadora' element={<Calculadora/>} />
        <Route path='/checklist' element={<Checklist/>} />
        <Route path='/pro' element={<Pro/>} />
      </Routes>
    </Layout>
  );
}
