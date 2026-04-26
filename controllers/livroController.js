import db from "../models/index.js"
const {Livro} = db

const getAllLivro = async (req,res,next) => {
    try {
        const livros = await Livro.findAll({raw:true});
        return res.json(livros);
    } catch (error) {
        next(error)
    }
}

const getLivroByGenero =  async(req,res,next) => {
    try {
        const genero = req.params.genero.toLowerCase();
        const livroGenero = await Livro.findAll({
            where:{genero : genero},
            raw: true
        })
        
        if(livroGenero.length === 0){
            const error = new Error("Genero nao encontrado");
            error.status = 404;
            throw error;
        }
        return res.json(livroGenero);
        
    } catch (error) {
        next(error);
    }
}

const getLivroByAutor = async(req,res,next) => {
    try {
        const autor = req.params.autor.toLowerCase();
        const livroAutor = await Livro.findAll({
            where:{autor:autor},
            raw:true
        })
        
        if(livroAutor.length === 0 ){
            const error = new Error("Autor nao encontrado");
            error.status = 404;
            throw error;
        }
        return res.json(livroAutor);
        
    } catch (error) {
        next(error);
    }
}

const getLivroById = async(req,res,next) => {
    try {
        const id = Number(req.params.id);

        if(!Number.isInteger(id) || id <= 0){
             const error = new Error("Insira um Id valido");
            error.status = 400;
            throw error;
        }

        const livro = await Livro.findByPk(id, {raw: true});    
        
        //tratamento de erro caso o livro o id nao exista
        if(!livro){
            const error = new Error("Livro nao encontrado");
            error.status = 404;
            throw error;
        }

        return res.json(livro);

    } catch (error) {
        next(error)
        
    }
}

const createLivro = async(req,res,next) => {
    try {
        const {titulo, autor, genero, quantidade} = req.body
        
        if(!titulo || !autor || !genero || !quantidade || quantidade === 0 ){
            const error = new Error("Dados obrigatorios faltando");
            error.status = 400;
            throw error;
        }

        await Livro.create({
            titulo: titulo.toLowerCase(),
            autor: autor.toLowerCase(),
            genero: genero.toLowerCase(),
            quantidade:quantidade

        })
        return res.status(201).json({message:"Livro cadastrado com sucesso"})
        
    } catch (error) {
        next(error)
    }
}

const deleteLivro = async(req,res, next) => {
    try {
        const id = Number(req.params.id);

        if(!Number.isInteger(id) || id <= 0){
            const error = new Error("Insira um Id valido");
            error.status = 400;
            throw error;
        }

        const del = await Livro.destroy({
            where:{id:id}
        })
        
        if (del === 0) {
            const error = new Error("Livro nao encontrado");
            error.status = 404;
            throw error;
        }


        return res.json({message:"Livro excluido com sucesso"})
        
    } catch (error) {
        next(error)
    }
}

export default {
    getAllLivro,
    getLivroByAutor,
    getLivroByGenero,
    getLivroById,
    createLivro,
    deleteLivro

}