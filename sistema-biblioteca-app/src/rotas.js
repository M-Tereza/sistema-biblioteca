import React from 'react';

import ListagemClientes from './views/listagem-clientes';
import ListagemValorDiarioMultas from './views/listagem-valorDiarioMultas';
import ListagemDuracaoPadraoEmprestimos from './views/listagem-duracaoPadraoEmprestimos';
import ListagemDuracaoPadraoReservas from './views/listagem-duracaoPadraoReservas';
import ListagemObras from './views/listagem-obras';
import ListagemGeneros from './views/listagem-generos';
import ListagemIdiomas from './views/listagem-idiomas';
import ListagemSecoes from './views/listagem-secoes';
import ListagemAutores from './views/listagem-autores';
import ListagemEditoras from './views/listagem-editoras';
import ListagemEmprestimos from './views/listagem-emprestimos';

import CadastroCliente from './views/cadastro-cliente';
import CadastroObra from './views/cadastro-obra';
import CadastroExemplar from './views/cadastro-exemplar';
import CadastroValorDiarioMulta from './views/cadastro-valorDiarioMulta';
import CadastroDuracaoPadraoEmprestimo from './views/cadastro-duracaoPadraoEmprestimo';
import CadastroDuracaoPadraoReserva from './views/cadastro-duracaoPadraoReserva';
import CadastroGenero from './views/cadastro-genero';
import CadastroSecao from './views/cadastro-secao';
import CadastroIdioma from './views/cadastro-idioma';
import CadastroAutor from './views/cadastro-autor';
import CadastroEditora from './views/cadastro-editora';

import Relatorios from './views/relatorios';

import PerfilCliente from './views/perfil-cliente';
import PerfilObra from './views/perfil-obra';
import PerfilExemplar from './views/perfil-exemplar';

import SelecionarExemplar from './views/selecionar-exemplar';
import SelecionarObra from './views/selecionar-obra';
import ConfirmarEmprestimo from './views/confirmar-emprestimo';
import ConfirmarReserva from './views/confirmar-reserva';

import EdicaoCliente from './views/edicao-cliente';
import EdicaoExemplar from './views/edicao-exemplar';

import Login from './views/login';

import PrivateRoute from './components/PrivateRoute';

import { Route, Routes, BrowserRouter } from 'react-router-dom';

function Rotas() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path='/login' element={<Login />} />

        <Route
          path='/listagem-obras'
          element={
            <PrivateRoute>
              <ListagemObras />
            </PrivateRoute>
          }
        />

        <Route
  path='/cadastro-cliente/:idParam?'
  element={
    <PrivateRoute roleRequired="ADMIN">
      <CadastroCliente />
    </PrivateRoute>
  }
/>

       <Route
    path='/cadastro-idioma/:idParam?'
    element={
    <PrivateRoute roleRequired="ADMIN">
      <CadastroIdioma />
    </PrivateRoute>
        }
        />

        <Route
          path='/listagem-clientes'
          element={
            <PrivateRoute>
              <ListagemClientes />
            </PrivateRoute>
          }
        />

        <Route
          path='/listagem-emprestimos'
          element={
            <PrivateRoute>
              <ListagemEmprestimos />
            </PrivateRoute>
          }
        />

        <Route
          path='/listagem-generos'
          element={
            <PrivateRoute>
              <ListagemGeneros />
            </PrivateRoute>
          }
        />

        <Route
          path='/listagem-idiomas'
          element={
            <PrivateRoute>
              <ListagemIdiomas />
            </PrivateRoute>
          }
        />

        <Route
          path='/listagem-secoes'
          element={
            <PrivateRoute>
              <ListagemSecoes />
            </PrivateRoute>
          }
        />

        <Route
          path='/listagem-autores'
          element={
            <PrivateRoute>
              <ListagemAutores />
            </PrivateRoute>
          }
        />

        <Route
          path='/listagem-editoras'
          element={
            <PrivateRoute>
              <ListagemEditoras />
            </PrivateRoute>
          }
        />

        <Route
          path='/listagem-valorDiarioMultas'
          element={
            <PrivateRoute>
              <ListagemValorDiarioMultas />
            </PrivateRoute>
          }
        />

        <Route
          path='/listagem-duracaoPadraoEmprestimos'
          element={
            <PrivateRoute>
              <ListagemDuracaoPadraoEmprestimos />
            </PrivateRoute>
          }
        />

        <Route
          path='/listagem-duracaoPadraoReservas'
          element={
            <PrivateRoute>
              <ListagemDuracaoPadraoReservas />
            </PrivateRoute>
          }
        />

        <Route
          path='/cadastro-obra/:idParam?'
          element={
            <PrivateRoute roleRequired="ADMIN">
              <CadastroObra />
            </PrivateRoute>
          }
        />

        <Route
          path='/cadastro-exemplar/:idParam?'
          element={
            <PrivateRoute roleRequired="ADMIN">
              <CadastroExemplar />
            </PrivateRoute>
          }
        />

        <Route
          path='/cadastro-valorDiarioMulta/:idParam?'
          element={
            <PrivateRoute roleRequired="ADMIN">
              <CadastroValorDiarioMulta />
            </PrivateRoute>
          }
        />

        <Route
          path='/cadastro-duracaoPadraoEmprestimo/:idParam?'
          element={
            <PrivateRoute roleRequired="ADMIN">
              <CadastroDuracaoPadraoEmprestimo />
            </PrivateRoute>
          }
        />

        <Route
          path='/cadastro-duracaoPadraoReserva/:idParam?'
          element={
            <PrivateRoute roleRequired="ADMIN">
              <CadastroDuracaoPadraoReserva />
            </PrivateRoute>
          }
        />

        <Route
          path='/cadastro-genero/:idParam?'
          element={
            <PrivateRoute roleRequired="ADMIN">
              <CadastroGenero />
            </PrivateRoute>
          }
        />

        <Route
          path='/cadastro-secao/:idParam?'
          element={
            <PrivateRoute roleRequired="ADMIN">
              <CadastroSecao />
            </PrivateRoute>
          }
        />

        <Route
          path='/cadastro-autor/:idParam?'
          element={
            <PrivateRoute roleRequired="ADMIN">
              <CadastroAutor />
            </PrivateRoute>
          }
        />

        <Route
          path='/cadastro-editora/:idParam?'
          element={
            <PrivateRoute roleRequired="ADMIN">
              <CadastroEditora />
            </PrivateRoute>
          }
        />

        <Route
          path='/relatorios'
          element={
            <PrivateRoute roleRequired="ADMIN">
              <Relatorios />
            </PrivateRoute>
          }
        />

        <Route
          path='/perfil-cliente/:id'
          element={
            <PrivateRoute>
              <PerfilCliente />
            </PrivateRoute>
          }
        />

        <Route
          path='/perfil-obra/:id'
          element={
            <PrivateRoute>
              <PerfilObra />
            </PrivateRoute>
          }
        />

        <Route
          path='/perfil-exemplar/:id'
          element={
            <PrivateRoute>
              <PerfilExemplar />
            </PrivateRoute>
          }
        />


        <Route
          path='/selecionar-exemplar/:idCliente/:idObra'
          element={
            <PrivateRoute>
              <SelecionarExemplar />
            </PrivateRoute>
          }
        />

        <Route
          path='/selecionar-obra/:idCliente'
          element={
            <PrivateRoute>
              <SelecionarObra />
            </PrivateRoute>
          }
        />

        <Route
          path='/confirmar-emprestimo/:idCliente/:idObra/:idExemplar'
          element={
            <PrivateRoute>
              <ConfirmarEmprestimo />
            </PrivateRoute>
          }
        />

        <Route
          path='/confirmar-reserva/:idCliente/:idObra'
          element={
            <PrivateRoute>
              <ConfirmarReserva />
            </PrivateRoute>
          }
        />

        <Route
          path='/edicao-cliente/:id'
          element={
            <PrivateRoute>
              <EdicaoCliente />
            </PrivateRoute>
          }
        />

        <Route
          path='/edicao-exemplar/:id'
          element={
            <PrivateRoute>
              <EdicaoExemplar />
            </PrivateRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default Rotas;