using AlunosAPI.Data;
using AlunosAPI.Models;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(options =>
    options.AddPolicy("Acesso Total", 
        configs => configs
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod())
);

var app = builder.Build();
app.UseCors("Acesso Total");

List<Aluno> alunos = new List<Aluno>();

//POST: /api/aluno/cadastrar
app.MapPost("/api/aluno/cadastrar",
    ([FromBody] Aluno aluno,
    [FromServices] AppDataContext ctx) =>
{
    Aluno? resultado = ctx.Alunos.FirstOrDefault
        (x => x.Nome == aluno.Nome);

    if (resultado is not null)
    {
        return Results.Conflict("Esse aluno já esta cadastrado no sistema!");
    }

    ctx.Alunos.Add(aluno);
    ctx.SaveChanges();
    return Results.Created("", aluno);
});


//GET: /api/aluno/listar
app.MapGet("/api/aluno/listar",
    ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Alunos.Any())
    {
        return Results.Ok(ctx.Alunos.ToList());
    }
    return Results.NotFound("A lista de alunos está vazia.");
});

//PUT – /api/aluno/checkin/{id} – COMPLEMENTAR
app.MapPut("/api/aluno/checkin/{id}", ([FromRoute] int id, [FromServices] AppDataContext ctx) =>
{
    Aluno? resultado = ctx.Alunos.Find(id);

    if (resultado is not null)
    {
        if (resultado.EstaPresente == false)
        {
            resultado.EstaPresente = true;
            resultado.TotalCheckins++;
            ctx.Alunos.Update(resultado);
            ctx.SaveChanges();
            return Results.Ok("Check-in realizado com suscesso");
        }
        return Results.Ok("O aluno informado já fez o check-in");
    }
    return Results.NotFound("Aluno não encontrado!");
});

//PUT – /api/aluno/checkout/{id} – COMPLEMENTAR
app.MapPut("/api/aluno/checkout/{id}", ([FromRoute] int id, [FromServices] AppDataContext ctx) =>
{
    Aluno? resultado = ctx.Alunos.Find(id);

    if (resultado is not null)
    {
        if (resultado.EstaPresente == true)
        {
            resultado.EstaPresente = false;
            ctx.Alunos.Update(resultado);
            ctx.SaveChanges();
            return Results.Ok("Check-out realizado com suscesso");
        }
        return Results.Ok("O aluno informado já fez o check-out");
    }
    return Results.NotFound("Aluno não encontrado!");
});

//GET: /api/aluno/presentes
app.MapGet("/api/aluno/presentes",
    ([FromServices] AppDataContext ctx) =>
{
    return Results.Ok(
        ctx.Alunos.Where(x => x.EstaPresente == true).ToList()
    );
});

//GET: /api/aluno/ausentes
app.MapGet("/api/aluno/ausentes",
    ([FromServices] AppDataContext ctx) =>
{
    
    return Results.Ok(ctx.Alunos.Where(x => x.EstaPresente == false).ToList());
});

//GET – /api/aluno/maisfrequente 
app.MapGet("/api/aluno/maisfrequente", ([FromServices] AppDataContext ctx) =>
{
    Aluno? resultado = ctx.Alunos.Where(x => !ctx.Alunos.Any(y => y.TotalCheckins > x.TotalCheckins)).FirstOrDefault();

    if (resultado is not null && resultado.TotalCheckins > 0)
    {
        return Results.Ok(resultado);
    }
    else
    {
        return Results.NotFound("Nenhum aluno com check-in.");
    }
});
app.Run();
