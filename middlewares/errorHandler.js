export default (err,req,res,next) => {
    console.log(err);

    const status = err.status || 500
    res.status(status).json({
        message: err.message || "erro interno do servidor"
    })
}