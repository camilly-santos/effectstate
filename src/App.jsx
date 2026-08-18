import { useState, useEffect } from 'react'
import { HashRouter as Router, Routes, Route, Link} from 'react-router-dom'

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [texto, setTexto] = useState('');

  //useEffect: executa toda vez que a lista de tarefas modificar
  useEffect(() => {
    document.title = `Tarefas (${tarefas.length})`
  }, [tarefas]);

  //Função para adicionar tarefas...
  const adicionar = () => {
    if (texto === '') return;
    setTarefas([...tarefas, texto]);
    setTexto('');
  };

  //Função para remover tarefa...
  const remover = (index) => {
    setTarefas(tarefas.filter((_, i) => i!== index))
  };

  return (
    <>
      <div>
        <h2>Gerenciador de Tarefas</h2>
        <p>Total de Tarefas: {tarefas.length}</p>
      </div>

      <div>
        <input type='text' placeholder='Digite uma tarefa...' value={texto}
          onChange={(e) => setTexto(e.target.value)} />

        <button type='button' onClick={adicionar}>Adicionar</button>
      </div>
        <ul>
          {tarefas.map((item, index) => (
            <li>
              {item}
              <br />
              <button type='button' onClick={() => remover(index)}>Remover</button>
            </li>
          ))}
        </ul>
    </>
  )
}

export default App
