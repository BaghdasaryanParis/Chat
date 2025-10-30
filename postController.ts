import {User} from './src/entity/User'
import {AppDataSource} from "./src/data-source";
import crypto from "node:crypto";

class PostController {
    async initUser(req, res) {
        const userRepo = AppDataSource.getRepository(User);
        const user = new User();
        const {firstName, lastName, age, email, password} = req.body;
        user.firstName = firstName;
        user.lastName = lastName;
        user.age = age;
        user.email = email;
        crypto.pbkdf2(password, '5', 1000, 32, 'sha512',(error, nonSharedBuffer)=>{
            if(error) throw error;
            else{
                user.password = nonSharedBuffer.toString("hex");
                userRepo.save(user)
                    .then(() => {res.status(201).json({message: 'Successfully registered'});})
                    .catch((req) => {res.status(500).send(error);})
            }
        })
        console.log(user);

    }
    async getUserData(req, res) {
        const userRepo = AppDataSource.getRepository(User);
        const user = await userRepo.findOne({})
    }
}

export default  new PostController();