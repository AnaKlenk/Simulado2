
export default interface Aluno{
    id?: string;
    nome: string;
    plano: string;
    estaPresente?: boolean;
    totalCheckins?: number;
    criadoEm?: string;
}