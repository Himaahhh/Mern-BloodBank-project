import { Router } from "express";
import * as rh from './requesthandler.js'
import { authenticateToken } from './Authmiddleware.js'

const router = Router()


router.route('/').get(rh.show)
router.route('/').post(rh.add)
router.route('/:id').delete(rh.del)
router.route('/:id').put(rh.update)
router.route('/data/:id').get(rh.getOneData)
router.route('/login').post(rh.login)

export default router


