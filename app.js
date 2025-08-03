const express = require('express');

const cookieParser = require('cookie-parser')
const cors = require('cors');
const { globalErrorHandle } = require('./Middlewares/globalError');
const { notFoundHandler } = require('./Middlewares/notFound');
const userRouter = require('./routes/user.router');

const app = express();

app.use(express.urlencoded({extended : true}));
app.use(express.json());
app.use(cookieParser())

app.use(cors({
     origin : process.env.FRONTEND_URL,
     credentials : true
}))



app.use('/api/v1/user',userRouter) 


app.use(globalErrorHandle);

app.use(notFoundHandler);






module.exports = app;

