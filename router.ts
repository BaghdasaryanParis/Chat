import Router from 'express'
import PostController from "./postController";
const route = new Router();

route.post('/', PostController.initUser)
route.get('/', async (req, res) => {

})
route.get('/:id', (req, res) => {})
route.put('/:id', (req, res) => {})
route.delete('/:id', (req, res) => {})

export default route;