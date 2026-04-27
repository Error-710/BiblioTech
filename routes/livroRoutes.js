import express from "express"
import livroController from "../controllers/livroController.js"
const router = express.Router()

//Pegar todos os livros
router.get("/", livroController.getAllLivro)

//Pegar os livros pelo genero
router.get('/genero/:genero',livroController.getLivroByGenero)

//pegar livros pelo autor
router.get("/autor/:autor", livroController.getLivroByAutor)

router.get("/titulo", livroController.getLivroByTitulo)

//Pegar livro pelo id
router.get("/:id", livroController.getLivroById)

//Criando novo livro
router.post("/", livroController.createLivro)

//deletando livro
router.delete("/:id", livroController.deleteLivro)

export default router;