import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import ModalVenda from "./ModalVenda";
import type { Sessao } from "../../models/Sessao";
import type { Filme } from "../../models/Filme";
import type { Sala } from "../../models/Sala";
import type { Ingresso } from "../../models/Ingresso";

export default function ListaSessoes() {
  const [sessoes, setSessoes] = useState<Sessao[]>([]);
  const [filmes, setFilmes] = useState<Filme[]>([]);
  const [salas, setSalas] = useState<Sala[]>([]);
  const [ingressos, setIngressos] = useState<Ingresso[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [sessaoSelecionada, setSessaoSelecionada] = useState<Sessao | null>(null);
  const [showModal, setShowModal] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [resSessoes, resFilmes, resSalas, resIngressos] = await Promise.all([
        api.get("/sessoes"),
        api.get("/filmes"),
        api.get("/salas"),
        api.get("/ingressos"),
      ]);
      setSessoes(resSessoes.data);
      setFilmes(resFilmes.data);
      setSalas(resSalas.data);
      setIngressos(resIngressos.data);
    } catch (error) {
      alert("Erro ao carregar dados.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const handleDelete = async (id: string | number) => {
    if (window.confirm("Tem certeza que deseja cancelar esta sessão?")) {
      try {
        await api.delete(`/sessoes/${id}`);
        setSessoes(sessoes.filter((s) => String(s.id) !== String(id)));
      } catch (error) {
        alert("Erro ao excluir a sessão.");
      }
    }
  };

  // Helpers Visuais
  const getNomeFilme = (id: string | number) => filmes.find((f) => String(f.id) === String(id))?.titulo || "---";
  
  const getLotacao = (sessao: Sessao) => {
    const sala = salas.find((s) => String(s.id) === String(sessao.salaId));
    const capacidade = sala ? sala.capacidade : 0;
    const vendidos = ingressos.filter(i => String(i.sessaoId) === String(sessao.id)).length;
    const percentual = capacidade > 0 ? (vendidos / capacidade) * 100 : 0;
    
    // Cores da barra
    let corBarra = "bg-success";
    if (percentual > 50) corBarra = "bg-warning";
    if (percentual > 90) corBarra = "bg-danger";

    return { vendidos, capacidade, percentual, corBarra, isLotado: vendidos >= capacidade };
  };

  const formatarDataBonita = (dataISO: string) => {
    const date = new Date(dataISO);
    return {
        dia: date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).toUpperCase(),
        hora: date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };
  };

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h2 className="fw-bold mb-0">Sessões Agendadas</h2>
            <small className="text-muted">Controle de horários e vendas</small>
        </div>
        <Link to="/sessoes/cadastro" className="btn btn-primary shadow-sm">
          <i className="bi bi-calendar-plus me-2"></i> Nova Sessão
        </Link>
      </div>

      {!loading && (
        <div className="card border-0 shadow-sm rounded-3">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="ps-4">Data / Hora</th>
                  <th>Filme & Sala</th>
                  <th style={{width: '25%'}}>Ocupação</th>
                  <th className="text-end pe-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {sessoes.map((sessao) => {
                    const lotacao = getLotacao(sessao);
                    const sala = salas.find(s => String(s.id) === String(sessao.salaId));
                    const dataObj = formatarDataBonita(sessao.dataHora);

                    return (
                      <tr key={sessao.id}>
                        <td className="ps-4">
                            <div className="d-flex align-items-center">
                                <div className="bg-light border rounded text-center p-2 me-3" style={{minWidth: '60px'}}>
                                    <span className="d-block fw-bold text-dark small">{dataObj.dia}</span>
                                </div>
                                <span className="fw-bold fs-5 text-dark">{dataObj.hora}</span>
                            </div>
                        </td>
                        <td>
                            <div className="fw-bold text-dark mb-1">{getNomeFilme(sessao.filmeId)}</div>
                            <div className="badge bg-light text-secondary border">
                                <i className="bi bi-geo-alt-fill me-1"></i> Sala {sala?.numero}
                            </div>
                        </td>
                        <td>
                            <div className="d-flex justify-content-between mb-1">
                                <small className="text-muted fw-bold">{lotacao.vendidos} / {lotacao.capacidade}</small>
                                <small className={`fw-bold ${lotacao.isLotado ? 'text-danger' : 'text-success'}`}>
                                    {Math.round(lotacao.percentual)}%
                                </small>
                            </div>
                            <div className="progress" style={{height: '8px', borderRadius: '4px'}}>
                                <div 
                                    className={`progress-bar ${lotacao.corBarra}`} 
                                    role="progressbar" 
                                    style={{width: `${lotacao.percentual}%`}}
                                ></div>
                            </div>
                        </td>
                        <td className="text-end pe-4">
                          <button 
                            onClick={() => { setSessaoSelecionada(sessao); setShowModal(true); }}
                            className="btn btn-sm btn-success shadow-sm me-2"
                            disabled={lotacao.isLotado}
                          >
                            <i className="bi bi-ticket-perforated-fill me-1"></i> Vender
                          </button>
                          
                          <div className="btn-group">
                            <Link to={`/sessoes/editar/${sessao.id}`} className="btn btn-sm btn-outline-secondary border-0" title="Editar">
                                <i className="bi bi-pencil"></i>
                            </Link>
                            <button onClick={() => handleDelete(sessao.id)} className="btn btn-sm btn-outline-danger border-0" title="Cancelar">
                                <i className="bi bi-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && sessaoSelecionada && (
        <ModalVenda 
          show={showModal}
          sessao={sessaoSelecionada}
          handleClose={() => { setShowModal(false); loadData(); }}
        />
      )}
    </div>
  );
}