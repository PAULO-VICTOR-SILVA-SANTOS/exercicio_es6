const alunos = [
    { nome: "Paulo", nota: 8 },
    { nome: "Maria", nota: 5 },
    { nome: "João", nota: 6 },
    { nome: "Ana", nota: 9 },
    { nome: "Carlos", nota: 4 }
];

function alunosAprovados(lista) {
    return lista.filter(aluno => aluno.nota >= 6);
}

const aprovados = alunosAprovados(alunos);

console.log(aprovados);