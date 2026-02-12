const fs = require('fs')

const conteudo = fs.readFileSync('./database.json','utf-8')
const dados = JSON.parse(conteudo)

function adicionarLivro(nome, autor,ano){
    const id = Date.now();
    const novoLivro ={
        id,
        nome,
        autor,
        ano,
    }
    dados.livros.push(novoLivro)
    fs.writeFileSync('./database.json',JSON.stringify(dados,null,2))
    console.log(`livro ${nome}`,'adicionado com sucesso')

}


function listarLivros(){
    const conteudo = fs.readFileSync('./database.json','utf-8')
    const dados = JSON.parse(conteudo)
    return dados.livros
}

function verLivrosPorId(id){
    const livros = dados.livros.find((user)=> user.id ===id)
    return livros
    }
   
   
    
    function removerLivro(id){
        dados.livros = dados.livros.filter((user)=> user.id !== id);
    fs.writeFileSync('./database.json', JSON.stringify(dados, null, 2));
    console.log(`livro com o id ${id}`,"removido com sucesso");
}

module.exports = {
    adicionarLivro,
    listarLivros,
    verLivrosPorId,
    removerLivro
} 