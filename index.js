const express = require('express')
const app = express()
const path = require('path')
const port = 9000

app.use(express.static('public'))

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'index.js'))
})

app.listen(port,()=>{
    console.log(`server running on port ${port}`)
})

