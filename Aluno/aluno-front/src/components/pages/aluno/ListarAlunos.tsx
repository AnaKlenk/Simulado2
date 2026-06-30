import { useEffect, useState } from "react";
import api from "../../../services/api";
import Aluno from "../../../models/Aluno";
import { Link } from "react-router-dom";

function ListarAlunos() {

    const [alunos, setAlunos] = useState<Aluno[]>([]);

    useEffect(() => {
        carregarAlunoAPI();
    },[])

    async function carregarAlunoAPI(){
        try {
            const resposta = 
                await api.get<Aluno[]>("/api/aluno/listar");            
            setAlunos(resposta.data);

        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div className="ListarAluno">
            <h1>Listar Alunos</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nome</th>
                        <th>Plano</th>
                        <th>Esta Presente?</th>
                        <th>TotalCheckins</th>
                    </tr>
                </thead>
                <tbody>
                    {alunos.map((aluno : any) => (
                        <tr key={aluno.id}>
                            <td>{aluno.id}</td>
                            <td>{aluno.nome}</td>
                            <td>{aluno.plano}</td>
                            <td>{aluno.estaPresente ? "sim":"não"}</td>
                            <td>{aluno.totalCheckins}</td>
                        </tr>
                    ))}
                </tbody> 
            </table>
        </div>
    );
}

export default ListarAlunos;