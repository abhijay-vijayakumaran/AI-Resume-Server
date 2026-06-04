const jsonServer=require('json-server')
const aiRbServer=jsonServer.create()
const router=jsonServer.router('db.json')
const middleware=jsonServer.defaults()

const PORT=3000

aiRbServer.use(middleware)
aiRbServer.use(router)

aiRbServer.listen(PORT,()=>{
    console.log(`AI-rb-server started running at PORT : ${PORT}`)
})
