import { useEffect, useState } from "react";
import api from "../../../services/api";
import Aluno from "../../../models/Aluno";

function MaisFrequente() {

    const [alunos, setAlunos] = useState<Aluno[]>([]);

    useEffect(() => {
        carregarAlunoAPI();
    },[])

    async function carregarAlunoAPI(){
        try {
            const resposta = 
                await api.get<Aluno>("/api/aluno/maisfrequente");            
            setAlunos([resposta.data]);

        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="AlunoMaisfrequente">
            <h1>Aluno mais frequente</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nome</th>
                        <th>Plano</th>
                        <th>Total Check-ins</th>
                    </tr>
                </thead>
                <tbody>
                    {alunos.map((aluno : any) => (
                        <tr key={aluno.id}>
                            <td>{aluno.id}</td>
                            <td>{aluno.nome}</td>
                            <td>{aluno.plano}</td>
                            <td>{aluno.totalCheckins}</td>
                        </tr>
                    ))}
                </tbody> 
            </table>
        </div>
    );
}

export default MaisFrequente;