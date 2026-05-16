import User from "../model/User.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

function generateToken(user) {
    return jwt.sign(
        { id: user._id, username: user.username, roles: user.roles },
        process.env.JWT_SECRET,
        { expiresIn: "24h" }
    )
}

class AuthController {

    async register(req, res) {
        try {
            const { username, password, roles } = req.body

            if (!username || !password) {
                return res.status(400).json({ message: "username и password обязательны" })
            }

            const candidate = await User.findOne({ username })
            if (candidate) {
                return res.status(400).json({ message: "Такой пользователь уже существует" })
            }

            const hashPassword = bcrypt.hashSync(password, 7)

            const allowedRoles = ["USER", "ADMIN"]
            const userRoles = Array.isArray(roles)
                ? roles.filter(r => allowedRoles.includes(r))
                : ["USER"]

            const user = new User({ username, password: hashPassword, roles: userRoles })
            await user.save()

            const token = generateToken(user)

            return res.status(201).json({
                message: "Пользователь успешно зарегистрирован",
                token,
                user: { id: user._id, username: user.username, roles: user.roles }
            })
        } catch (e) {
            console.log(e)
            res.status(500).json({ message: "Ошибка сервера при регистрации" })
        }
    }

    async login(req, res) {
        try {
            const { username, password } = req.body

            if (!username || !password) {
                return res.status(400).json({ message: "username и password обязательны" })
            }

            const user = await User.findOne({ username })
            if (!user) {
                return res.status(404).json({ message: "Пользователь не найден" })
            }

            const validPassword = bcrypt.compareSync(password, user.password)
            if (!validPassword) {
                return res.status(400).json({ message: "Неверный пароль" })
            }

            const token = generateToken(user)

            return res.json({
                message: "Вход выполнен успешно",
                token,
                user: { id: user._id, username: user.username, roles: user.roles }
            })
        } catch (e) {
            console.log(e)
            res.status(500).json({ message: "Ошибка сервера при входе" })
        }
    }

    async getAll(req, res) {
        try {
            const users = await User.find({}, { password: 0 })
            return res.json(users)
        } catch (e) {
            console.log(e)
            res.status(500).json({ message: "Ошибка сервера" })
        }
    }
}

export default new AuthController()