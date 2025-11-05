import React, { useState } from "react";
import "./App.css";

function App() {
  const [alunos, setAlunos] = useState([
    { id: 1, nome: "Pedro Coelho", curso: "Engenharia", matricula: "20231001" },
    { id: 2, nome: "Carlos Lira Bueno", curso: "Sistemas de Informação", matricula: "20232002" },
    { id: 3, nome: "Beatriz Lima", curso: "Ciência da Computação", matricula: "20231003" },
  ]);

  const [novoAluno, setNovoAluno] = useState({ nome: "", curso: "", matricula: "" });
  const [editando, setEditando] = useState(null);

  const handleChange = (e) => {
    setNovoAluno({ ...novoAluno, [e.target.name]: e.target.value });
  };

  const handleAdicionar = () => {
    if (!novoAluno.nome || !novoAluno.curso || !novoAluno.matricula) return;
    setAlunos([...alunos, { ...novoAluno, id: alunos.length + 1 }]);
    setNovoAluno({ nome: "", curso: "", matricula: "" });
  };

  const handleEditar = (id) => {
    const aluno = alunos.find((a) => a.id === id);
    setNovoAluno(aluno);
    setEditando(id);
  };

  const handleSalvarEdicao = () => {
    setAlunos(alunos.map((a) => (a.id === editando ? novoAluno : a)));
    setNovoAluno({ nome: "", curso: "", matricula: "" });
    setEditando(null);
  };

  const handleExcluir = (id) => {
    setAlunos(alunos.filter((a) => a.id !== id));
  };

  return (
    <div className="container">
      <h1>Cadastro de Alunos</h1>

      <div className="formulario">
        <input
          type="text"
          name="nome"
          placeholder="Nome do aluno"
          value={novoAluno.nome}
          onChange={handleChange}
        />
        <input
          type="text"
          name="curso"
          placeholder="Curso"
          value={novoAluno.curso}
          onChange={handleChange}
        />
        <input
          type="text"
          name="matricula"
          placeholder="Matrícula"
          value={novoAluno.matricula}
          onChange={handleChange}
        />
        {editando ? (
          <button className="btn-verde" onClick={handleSalvarEdicao}>
            Salvar Edição
          </button>
        ) : (
          <button className="btn-verde" onClick={handleAdicionar}>
            Incluir Novo Aluno
          </button>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Nome</th>
            <th>Curso</th>
            <th>Matrícula</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {alunos.map((aluno) => (
            <tr key={aluno.id}>
              <td>{aluno.id}</td>
              <td>{aluno.nome}</td>
              <td>{aluno.curso}</td>
              <td>{aluno.matricula}</td>
              <td>
                <button className="btn-azul" onClick={() => handleEditar(aluno.id)}>
                  Editar
                </button>
                <button className="btn-vermelho" onClick={() => handleExcluir(aluno.id)}>
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
