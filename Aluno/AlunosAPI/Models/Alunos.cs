using System;

namespace AlunosAPI.Models;

public class Aluno
{

    public int Id { get; set; }
    public string? Nome { get; set; }
    public string? Plano { get; set; }
    public bool EstaPresente { get; set; } = false;
    public int TotalCheckins { get; set; } = 0;
    public DateTime CriadoEm { get; set; } = DateTime.Now;

}