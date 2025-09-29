import express from "express"
const router = express.Router()
import { isAdmin } from "../middleware/admin.js"
import { enable,disable,userpage } from "../controller/admincontroller.js"


router.get('/',isAdmin,userpage)
router.get('/users',isAdmin,userpage)
router.get('/users/:id/enable',isAdmin,enable)
router.get('/users/:id/disable',isAdmin,disable)


export default router;