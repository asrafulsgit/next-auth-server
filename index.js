const dotenv = require('dotenv');
dotenv.config();
const {mongoose} = require('mongoose');
const app = require('./app');


const PORT = process.env.PORT || 3000;
let server;
const initServer = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_DB_URL);
        
        server = app.listen(PORT,()=>{
            console.log(`Server is running at ${PORT}`)
        })
    } catch (error) {
        console.log(error)
    }
}

initServer();

process.on("unhandledRejection",(err)=>{
    console.log('unhandledRejection',err);

    if(server){
        server.close(()=>{
            process.exit(1);
        })
    }
    process.exit(1);
})


process.on("uncaughtException",(err)=>{
    console.log('uncaughtException', err);

    if(server){
        server.close(()=>{
            process.exit(1);
        })
    }
    process.exit(1);
})

process.on('SIGTERM',()=>{
    console.log('SIGTERM error');

    if(server){
        server.close(()=>{
            process.exit(1);
        })
    }
    process.exit(1);
})

process.on('SIGINT',()=>{
    console.log('SIGINT : Stop the server gracefully...');
    
    if(server){
        server.close(()=>{
            process.exit(1);
        })
    }
    process.exit(1);

})
