import { BrowserRouter, Routes, Route } from "react-router-dom";
import CadastroAluno from "./pages/CadastroAluno";
import Anamnese from "./pages/Anamnese";
import Medidas from "./pages/Medidas";
import Dobras from "./pages/Dobras";
import FichaFinal from "./pages/FichaFinal";



export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CadastroAluno />} />
        <Route path="/anamnese" element={<Anamnese />} />
        <Route path="/medidas" element={<Medidas />} />
<Route path="/dobras" element={<Dobras />} />
<Route path="/ficha" element={<FichaFinal />} />
      </Routes>
    </BrowserRouter>
  );
}