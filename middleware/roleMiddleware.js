export function roleMiddleware(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "Не авторизован" })
        }

        const userRoles = req.user.roles || []
        const hasRole = userRoles.some((role) => allowedRoles.includes(role))

        if (!hasRole) {
            return res.status(403).json({
                message: `Доступ запрещён. Требуется роль: ${allowedRoles.join(" или ")}`,
            })
        }

        next()
    }
}
