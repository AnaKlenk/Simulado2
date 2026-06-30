import { useEffect, useState } from "react";
import api from "../../../services/api";
import Aluno from "../../../models/Aluno";
import { Link } from "react-router-dom";

function Presentes() {

    const [alunos, setAlunos] = useState<Aluno[]>([]);

    useEffect(() => {
        carregarAlunoAPI();
    },[])

    async function carregarAlunoAPI(){
        try {
            const resposta = 
                await api.get<Aluno[]>("/api/aluno/presentes");            
            setAlunos(resposta.data);

        } catch (error) {
            console.log(error);
        }
    }
        async function FazerCheckout(id : number){
        try{
                await api.put(`/api/aluno/checkout/${id}`);
            carregarAlunoAPI();
        }catch(error){
            console.log(error);
        }
    }
    return (
        <div className="AlunosPresntes">
            <h1>Alunos Presentes</h1>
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
                                <button onClick={() => FazerCheckout(aluno.id)}>
                                    Check-out
                                </button>            
                            </td>
                        </tr>
                    ))}
                </tbody> 
            </table>
        </div>
    );
}

export default Presentes;