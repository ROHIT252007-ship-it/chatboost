const http=require('http');
const dotenv=require('dotenv');
dotenv.config({path:'./src/config/.env'});

const app=require('./src/config/app');
const { initserver } = require('./src/utils/socket');

const server=http.createServer(app);

initserver(server);

const port=process.env.PORT || 9000;


server.listen(port,()=>{
    console.log(`http://localhost:${port}`);
});