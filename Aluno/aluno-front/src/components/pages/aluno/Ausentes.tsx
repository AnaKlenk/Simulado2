import { useEffect, useState } from "react";
import api from "../../../services/api";
import Aluno from "../../../models/Aluno";
import { Link } from "react-router-dom";

function Ausentes() {

    const [alunos, setAlunos] = useState<Aluno[]>([]);

    useEffect(() => {
        carregarAlunoAPI();
    },[])

    async function carregarAlunoAPI(){
        try {
            const resposta = 
                await api.get<Aluno[]>("/api/aluno/ausentes");            
            setAlunos(resposta.data);

        } catch (error) {
            console.log(error);
        }
    }
        async function FazerCheckIn(id : string){
        try{
            const resposta = 
                await api.put(`/api/aluno/checkin/${id}`);
            carregarAlunoAPI();
        }catch(error){
            console.log(error);
        }
    }
    return (
        <div className="AlunosAusentes">
            <h1>Alunos Ausentes</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nome</th>
                        <th>Plano</th>
                        <th>TotalCheckins</th>
                    </tr>
                </thead>
                <tbody>
                    {alunos.map((aluno : any) => (
                        <tr key={aluno.id}>
                            <td>{aluno.id}</td>
                            <td>{aluno.nome}</td>
                            <td>{aluno.plano}</td>
                            <td>{aluno.totalCheckins}</td>
                            <td>
                                <button onClick={() => FazerCheckIn(aluno.id)}>
                                    Check-in
                                </button>            
                            </td>
                        </tr>
                    ))}
                </tbody> 
            </table>
        </div>
    );
}

export default Ausentes;