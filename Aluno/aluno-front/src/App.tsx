import React from 'react';
import ListarAlunos from './components/pages/aluno/ListarAlunos';
import CadastrarAluno from './components/pages/aluno/CadastrarAluno';
import Presentes from './components/pages/aluno/Presentes';
import Ausentes from './components/pages/aluno/Ausentes';
import MaisFrequente from './components/pages/aluno/MaisFrequente';

import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/pages/aluno/cadastrar">Cadastrar Aluno</Link>
            </li>
            <li>
              <Link to="/pages/aluno/presentes">Alunos Presentes</Link>
            </li>
            <li>
              <Link to="/pages/aluno/ausentes">Alunos Ausentes</Link>
            </li><li>
              <Link to="/pages/aluno/maisfrequente">Mais Frequente</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<ListarAlunos/>} />

          <Route path="/pages/aluno/cadastrar" 
            element={<CadastrarAluno/>} />

          <Route path="/pages/aluno/presentes" 
            element={<Presentes/>} />

          <Route path="/pages/aluno/ausentes" 
            element={<Ausentes/>} />

          <Route path="/pages/aluno/maisfrequente" 
            element={<MaisFrequente/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;