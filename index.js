const MongoStore = require('connect-mongo')
const express = require('express')
const app = express()
const session = require('express-session')

app.use(session({
    secret: 'secretpassword',
    resave: false,
    saveUninitialized: false,
    // store: MongoStore.create({ mongoUrl: 'mongodb://127.0.0.1:27017/sessionDB' }),
    store: MongoStore.create({
        mongoUrl: 'mongodb://127.0.0.1:27017/sessionDB',
        collectionName: 'mysession'
    }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 }
}))
app.get('/', (req, res) => {
    if (req.session.username) {
        res.send(`this is your session name :=>${req.session.username}`)
    } else {
        res.send(`this is not session created please create`)
    }
})

app.get('/set-session', (req, res) => {
    req.session.username = 'digvijay kumar'
    res.send('<h1>user name has been set in session.</h1>')
})
app.get('/get-session', (req, res) => {
    if (req.session.username) {
        res.send(`<h1>this is your session name : ${req.session.username}</h1>`)
    } else {
        res.send(`<h1>session not set</h1>`)
    }
})
app.get('/destroy', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            res.send('<h1>error in session</h1>')
        } else {
            res.send('<h1>successfully destroy</h1>')
        }
    })
})


app.listen(3000, () => {
    console.log(`server is on 3000`);
})