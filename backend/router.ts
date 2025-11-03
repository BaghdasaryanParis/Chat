import Router from 'express'
import PostController from "./controller/postController";
const route = new Router();

route.post('/', PostController.initUser)
route.get('/:id', PostController.getUserData)
route.put('/:id', PostController.putUser)
route.delete('/:id', (req, res) => {})

export default route;