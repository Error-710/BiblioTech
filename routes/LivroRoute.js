import express, { raw } from "express"
import db from "../models/index.js"

const {Livro} = db
const router = express.Router()

//Pegar todos os livros
router.get("/", async (req,res) => {
    try {
        const livros = await Livro.findAll({raw:true});
        return res.json(livros);
    } catch (error) {
        return res.status(500).json({
            message:"Falha interna do Servidor",
            error:error.message
        })
    }
})


//Pegar os livros pelo genero
router.get('/genero/:genero', async(req,res) => {
    try {
        const genero = req.params.genero.toLowerCase();
        const livroGenero = await Livro.findAll({
            where:{genero : genero},
            raw: true
        })
        
        if(livroGenero.length === 0){
            return res.status(404).json({message:"genero nao encontrado"});
        }
        return res.json(livroGenero);
        
    } catch (error) {
        return res.status(500).json({
            message:"Erro interno do servidor",
            error: error.message
        })
    }
})

//pegar livros pelo autor
router.get("/autor/:autor", async(req,res) => {
    try {
        const autor = req.params.autor.toLowerCase();
        const livroAutor = await Livro.findAll({
            where:{autor:autor},
            raw:true
        })
        
        if(livroAutor.length === 0 ){
            return res.status(404).json({message:"autor nao encontrado"})
        }
        return res.json(livroAutor);
        
    } catch (error) {
        return res.status(500).json({
            message:"Erro interno do servidor",
            error:error.message
        })
    }
})

//Pegar livro pelo id
router.get("/:id", async(req,res) => {
    try {
        const id = Number(req.params.id);

        if(!Number.isInteger(id) || id <= 0){
            return res.status(400).json({message: "insira um id valido"})
        }

        const livro = await Livro.findByPk(id, {raw: true});    
        
        //tratamento de erro caso o livro o id nao exista
        if(!livro){
            return res.status(404).json({message:"Livro nao encontrado"})
        }

        return res.json(livro);

    } catch (error) {
        return res.status(500).json({
            message:"Erro interno do servidor",
            error: error.message
        });
        
    }
})

//Criando novo livro
router.post("/", async(req, res) => {
    try {
        const {titulo, autor, genero, quantidade} = req.body
        
        if(!titulo || !autor || !genero || !quantidade || quantidade === 0 ){
            return res.status(400).json({message: "Dados obrigatorios faltando"})
        }

        await Livro.create({
            titulo: titulo.toLowerCase(),
            autor: autor.toLowerCase(),
            genero: genero.toLowerCase(),
            quantidade:quantidade

        })
        return res.status(201).json({message:"Livro cadastrado com sucesso"})
        
    } catch (error) {
         return res.status(500).json({
            message:"Erro interno do servidor",
            error:error.message
        })       
    }


})


export default router