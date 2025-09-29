import express from "express"
const router = express.Router()
import { postRegister,getlogin, postlogin, getregister,logout,homepage} from "../controller/usercontroller.js";



router.get("/register",getregister)
router.post("/register",postRegister)


router.get("/login",getlogin)
router.post("/login",postlogin)

router.get("/home",homepage)



router.post('/logout',logout)


 
export default router;