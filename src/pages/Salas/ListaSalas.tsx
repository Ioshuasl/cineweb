import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import type { Sala } from "../../models/Sala";

export default function ListaSalas() {
  const [salas, setSalas] = useState<Sala[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/salas")
      .then(res => setSalas(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
    if (window.confirm("Deseja realmente excluir esta sala?")) {
      try {
        await api.delete(`/salas/${id}`);
        setSalas(salas.filter((sala) => sala.id !== id));
      } catch (error) {
        alert("Erro ao excluir sala.");
      }
    }
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
           <h2 className="fw-bold mb-0">Salas de Exibição</h2>
           <small className="text-muted">Estrutura física do cinema</small>
        </div>
        <Link to="/salas/cadastro" className="btn btn-primary shadow-sm">
          <i className="bi bi-plus-lg me-2"></i> Nova Sala
        </Link>
      </div>

      {!loading && (
        <div className="row g-4">
           
           <div className="col-12">
             <div className="card border-0 shadow-sm rounded-3">
                <table className="table table-hover align-middle mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="ps-4">Identificação</th>
                      <th>Capacidade</th>
                      <th className="text-end pe-4">Gerenciar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {salas.map((sala) => (
                      <tr key={sala.id}>
                        <td className="ps-4">
                          <div className="d-flex align-items-center">
                            <div className="bg-light rounded-circle d-flex align-items-center justify-content-center me-3" style={{width: 45, height: 45}}>
                               <i className="bi bi-door-open-fill fs-5 text-secondary"></i>
                            </div>
                            <div>
                                <h6 className="mb-0 fw-bold">Sala {sala.numero}</h6>
                                <small className="text-muted">ID: {sala.id}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                             <i className="bi bi-people-fill text-muted me-2"></i>
                             <span className="fw-semibold">{sala.capacidade} assentos</span>
                          </div>
                        </td>
                        <td className="text-end pe-4">
                          <Link to={`/salas/editar/${sala.id}`} className="btn btn-sm btn-light text-primary me-2">
                            <i className="bi bi-pencil-fill"></i>
                          </Link>
                          <button onClick={() => handleDelete(sala.id)} className="btn btn-sm btn-light text-danger">
                            <i className="bi bi-trash-fill"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
           </div>
        </div>
      )}
    </div>
  );
}