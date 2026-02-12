
const userService = require('./services/userServices');

userService.adicionarLivro("como treinar o seu dragão","indefinido",2004);

const livros = userService.listarLivros()
console.log(livros)

const listalivros = userService.verLivrosPorId(1770907609192)
console.log(listalivros)

const removeLivro = userService.removerLivro(1770907748895)
console.log(removeLivro)