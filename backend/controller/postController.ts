import {User} from '../src/entity/User'
import {AppDataSource} from "../src/data-source";
import crypto from "node:crypto";
import {promisify} from "node:util";

class PostController {
    async initUser(req, res) {
        try{
            const userRepo = AppDataSource.getRepository(User);
            const user = new User();
            const {firstName, lastName, age, email, password} = req.body;
            user.firstName = firstName;
            user.lastName = lastName;
            user.age = age;
            user.email = email;
            if (password) {
                user.password = await this.hashPassword(password);
            }
            userRepo.save(user)
                .then(() => {res.status(201).json({message: 'Successfully registered'});})
                .catch((req) => {res.status(500).send(req);})
            console.log(user);
        } catch (error) {
            res.status(500).send(error);
        }


    }
    async getUserData(req, res) {
        const userRepo = AppDataSource.getRepository(User);
        try {
            const user = await userRepo.findOneBy({ id: req.params.id });

            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json(user);
        } catch (error) {
            res.status(500).json({ message: 'Server error', error });
        }

    }
    async putUser(req, res) {
        const userRepo = AppDataSource.getRepository(User);
        const id = parseInt(req.params.id);
        try{
            const user = await userRepo.findOneBy({ id: req.params.id });
            const {firstName, lastName, age, email, password} = req.body;
            if(!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            if (password) {
                user.password = await this.hashPassword(password);
            }
            user.firstName = firstName ?? user.firstName;
            user.lastName = lastName ?? user.lastName;
            user.age = age ?? user.age;
            user.email = email ?? user.email;
            await userRepo.update({id: req.params.id}, {...user})
                .then(() => {res.status(205).json({message: 'Successfully registered'});})
                .catch((req) => {res.status(500).send(req);})
        }
        catch(err){
            return res.status(500).json({message: "Server error"});
        }

    }
    protected async hashPassword(password: string) {
        const pbkdf2Async = promisify(crypto.pbkdf2);
        const derivedKey = await pbkdf2Async(password, '5', 1000, 32, "sha512");
        return derivedKey.toString("hex");
    }
}

export default new PostController();