import express from 'express';
import router from './router';
import { AppDataSource } from "./src/data-source";


const PORT = process.env.PORT || 3000;
const app = express();
app.use(express.json());
app.use('/api', router)

async function startApp(){
    try {
        await app.listen(PORT, () => {})
        AppDataSource.initialize().then(async () => {
            if(AppDataSource.isInitialized){
                console.log('App is initialized');
            }
            else{
                console.log('App isnt already initialized');
            }
        } )
    } catch (error) {
        console.log(error)
    }
}
startApp();