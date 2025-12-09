import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import type { Filme } from "../../models/Filme";

export default function ListaFilmes() {
    const [filmes, setFilmes] = useState<Filme[]>([]);
    const [busca, setBusca] = useState(""); // Estado para a barra de pesquisa
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState("");

    // Helpers para UI
    const getBadgeColor = (classificacao: string) => {
        switch (classificacao) {
            case "Livre": return "bg-success";
            case "10 anos": return "bg-info text-dark";
            case "12 anos": return "bg-primary";
            case "14 anos": return "bg-warning text-dark";
            case "16 anos": return "bg-orange"; // Bootstrap padrão não tem orange, usar warning ou custom
            case "18 anos": return "bg-danger";
            default: return "bg-secondary";
        }
    };

    const loadFilmes = async () => {
        try {
            setLoading(true);
            const response = await api.get("/filmes");
            setFilmes(response.data);
            setErro("");
        } catch (error) {
            setErro("Não foi possível carregar a lista de filmes.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadFilmes(); }, []);

    const handleDelete = async (id: number) => {
        if (window.confirm("Tem certeza que deseja excluir este filme?")) {
            try {
                await api.delete(`/filmes/${id}`);
                setFilmes(filmes.filter(filme => filme.id !== id));
            } catch (error) {
                alert("Erro ao excluir o filme.");
            }
        }
    };

    // Filtro local
    const filmesFiltrados = filmes.filter(filme => 
        filme.titulo.toLowerCase().includes(busca.toLowerCase())
    );

    return (
        <div className="container-fluid">
            {/* Header com Busca e Botão */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold mb-0 text-dark">Catálogo de Filmes</h2>
                    <small className="text-muted">Gerencie os títulos em cartaz</small>
                </div>
                <Link to="/filmes/cadastro" className="btn btn-primary shadow-sm">
                    <i className="bi bi-plus-lg me-2"></i> Novo Filme
                </Link>
            </div>

            {/* Barra de Pesquisa */}
            <div className="row mb-4">
                <div className="col-md-6">
                    <div className="input-group">
                        <span className="input-group-text bg-white border-end-0">
                            <i className="bi bi-search text-muted"></i>
                        </span>
                        <input 
                            type="text" 
                            className="form-control border-start-0 ps-0" 
                            placeholder="Pesquisar filme por título..." 
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {loading && <div className="text-center my-5"><div className="spinner-border text-primary"></div></div>}
            {erro && <div className="alert alert-danger">{erro}</div>}

            {!loading && !erro && (
                <div className="card border-0 shadow-sm rounded-3">
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th className="ps-4">Filme</th>
                                        <th>Gênero</th>
                                        <th>Duração</th>
                                        <th>Classificação</th>
                                        <th className="text-end pe-4">Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filmesFiltrados.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="text-center py-5 text-muted">
                                                <i className="bi bi-film fs-1 d-block mb-2"></i>
                                                Nenhum filme encontrado.
                                            </td>
                                        </tr>
                                    ) : (
                                        filmesFiltrados.map((filme) => (
                                            <tr key={filme.id}>
                                                <td className="ps-4">
                                                    <div className="d-flex align-items-center">
                                                        <div className="avatar-initials me-3">
                                                            {filme.titulo.substring(0, 2).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <div className="fw-bold text-dark">{filme.titulo}</div>
                                                            <small className="text-muted">ID: {filme.id}</small>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td><span className="text-muted">{filme.genero}</span></td>
                                                <td><i className="bi bi-clock me-1 text-muted"></i> {filme.duracao} min</td>
                                                <td>
                                                    <span className={`badge rounded-pill ${getBadgeColor(filme.classificacao)}`}>
                                                        {filme.classificacao}
                                                    </span>
                                                </td>
                                                <td className="text-end pe-4">
                                                    <Link
                                                        to={`/filmes/editar/${filme.id}`}
                                                        className="btn btn-light btn-sm me-2 text-primary"
                                                        title="Editar"
                                                    >
                                                        <i className="bi bi-pencil-fill"></i>
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(filme.id)}
                                                        className="btn btn-light btn-sm text-danger"
                                                        title="Excluir"
                                                    >
                                                        <i className="bi bi-trash-fill"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}