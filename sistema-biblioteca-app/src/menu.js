import React from "react";
import { Link } from "react-router-dom";

function Menu() {
  const role = localStorage.getItem("role");

  return (
    <div className="menu">
      <ul>

        <li>
          <Link to="/listagem-obras">Obras</Link>
        </li>

        <li>
          <Link to="/listagem-clientes">Clientes</Link>
        </li>

        {role === "ADMIN" && (
          <>
            <li>
              <Link to="/cadastro-obra">Cadastro Obra</Link>
            </li>

            <li>
              <Link to="/cadastro-autor">Cadastro Autor</Link>
            </li>

            <li>
              <Link to="/cadastro-editora">Cadastro Editora</Link>
            </li>

            <li>
              <Link to="/relatorios">Relatórios</Link>
            </li>
          </>
        )}

        {role === "USER" && (
          <>
            <li>
              <Link to="/selecionar-obra/1">Emprestimos</Link>
            </li>

            <li>
              <Link to="/listagem-emprestimos">Meus empréstimos</Link>
            </li>
          </>
        )}

      </ul>
    </div>
  );
}

export default Menu;