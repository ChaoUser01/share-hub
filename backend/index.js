const express = require('express')
const app = express()

const port = 3001;

app.get('/api', (req, res)=>{
    res.json({message: "Hello From The Backend!"})
})
app.listen(port, ()=>{
    console.log('server running on port', port)
})