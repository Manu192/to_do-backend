const jsonServer =require("json-server")

const todosserver = jsonServer.create()

const middleware = jsonServer.defaults()

const router = jsonServer.router("db.json")

todosserver.use(middleware)
todosserver.use(router)

const PORT = process.env.PORT ||4000 


todosserver.listen(PORT,()=>{
    console.log(`server is running at port ${PORT}`)
})