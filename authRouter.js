import { Router } from "express"
import AuthController from "./controllers/AuthController.js"
import { authMiddleware } from "./middleware/authMiddleware.js"
import { roleMiddleware } from "./middleware/roleMiddleware.js"

const router = new Router()

// Публичные маршруты
router.post("/register", AuthController.register)
router.post("/login",    AuthController.login)

router.get("/profile", authMiddleware, (req, res) => {
    res.json({ message: "Ваш профиль", user: req.user })
})

// Только ADMIN — USER получит 403
router.get("/getuser", authMiddleware, roleMiddleware("ADMIN"), AuthController.getAll)


export default router