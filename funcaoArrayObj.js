const alunos = [
    { nome: "Ana", nota: 8 },
    { nome: "Bruno", nota: 5 },
    { nome: "Carlos", nota: 7 },
];

function verificarNotas(alunos) {
    let contadorAP = 0;
    let contadorRP = 0
    for (let i = 0; i < alunos.length; i++) {
        if (alunos[i].nota >= 7) {
            let alunoAprovado = "Aprovado";
            console.log(`Aluno: ${alunos[i].nome} - Nota: ${alunos[i].nota} - ${alunoAprovado}`);
            contadorAP++;
        } else {
            let alunoReprovado = "Reprovado";
            console.log(`Aluno: ${alunos[i].nome} - Nota: ${alunos[i].nota} - ${alunoReprovado}`);
            contadorRP++;
        }
    }
    return {
        alunoAP: contadorAP,
        alunoRP: contadorRP,
    };
}

let mostrarMediaAlunos = verificarNotas(alunos);
console.log(`Quantidade de alunos aprovados: ${mostrarMediaAlunos.alunoAP} `);
console.log(`Quantidade de alunos reprovados: ${mostrarMediaAlunos.alunoRP}`);
