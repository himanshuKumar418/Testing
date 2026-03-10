require('dotenv').config()
const express  = require('express')
const app = express()
const port = 4000

app.get('/',(req,res) => {
    res.send('HELLO WORLD!')
})
app.get('/twitter', (req,res) => {
     res.send('HIIII')
})
app.get('/login',(req,res) => {
    res.send('<h1>PLEASE HELP</h1>')
})
app.listen(process.env.PORT,() => {
    console.log(`EXMAPLE : APP LISTENING ON PORT ${port}`)
})