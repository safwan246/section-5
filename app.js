import express from "express";
const app = express()
import userRouter from "./router/usersrouter.js"
import adminRouter from "./router/adminrouter.js"
import { connectdb } from "./db/mongoos.js";

import session from "express-session"
const port = process.env.PORT || 3006;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

await connectdb();

app.use(session({
    secret: 'keyboard cat',
    resave: false,
    saveUninitialized:true,
}))


app.set("view engine" ,"ejs");
app.use("/",userRouter);
app.use("/admin",adminRouter);




app.listen(port,()=>console.log("server running on port 3006"))

// import express from 'express'
// import adminRouter from './router/adminrouter.js'
// import userRouter from './router/usersrouter.js'
// import { connectdb } from './db/mongoos.js'
// import session from 'express-session'

// const app = express()
// const port = process.env.PORT || 3006;

// await connectdb()

// app.use(session({
//     secret: 'keybord cat',
//     resave:false,
//     saveUninitialized:true
// }))

// app.set("engine views","ejs")
// app.use('/',userRouter)
// app.use('/admin',adminRouter)


// console.log(port,()=>console.log(`server running on port ${port}`))

