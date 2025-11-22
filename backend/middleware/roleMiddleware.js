const roleMiddleware = (role) => (req, res, next) => {
    if(req.user.designation !== role){
        return res.status(403).json({message: "Forbidden: Wrong Role"})
    }
    next();
}

module.exports = roleMiddleware;