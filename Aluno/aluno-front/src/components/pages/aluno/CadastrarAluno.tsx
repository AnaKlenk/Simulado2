import { useState } from "react";
import Aluno from "../../../models/Aluno";
import api from "../../../services/api";

function CadastrarAluno(){

    const [nome, setNome] =  useState("");
    const [plano, setPlano] =  useState("");

    async function enviarAlunoAPI(e : any){
        e.preventDefault();
        
        try {
            const aluno : Aluno = { 
                nome, 
                plano
            };


           const resposta = 
            await api.post("/api/aluno/cadastrar", aluno);

            setNome("");
            setPlano("");

            console.log(resposta.data);
        } catch (error) {
            console.log(error);
        }

    }

    return(
        <div className="CadastrarAluno">
            <h1>Cadastrar Aluno</h1>
            <form onSubmit={enviarAlunoAPI}>
                <div>
                    <label>Nome:</label>
                    <input value={nome} required type="text" onChange={
                        (e : any) => {setNome(e.target.value)}
                    }/>
                </div>
                <div>
                    <label>Plano:</label>
                    <input value={plano} required type="text" onChange={
                        (e : any) => {setPlano(e.target.value)}
                    }/>
                </div>
                <div>
                    <button type="submit">
                        Cadastrar
                    </button>
                </div>
            </form>
        </div>
    )
}

export default CadastrarAluno;