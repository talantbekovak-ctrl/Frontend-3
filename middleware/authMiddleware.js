import jwt from "jsonwebtoken"

export function authMiddleware(req, res, next) {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader) {
            return res.status(401).json({ message: "Не авторизован: токен не передан" })
        }
        
        const token = authHeader.split(" ")[1]
        if (!token) {
            return res.status(401).json({ message: "Не авторизован: неверный формат токена" })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded   // { id, username, roles }
        next()

    } catch (e) {
        return res.status(401).json({ message: "Не авторизован: токен недействителен" })
    }
}
