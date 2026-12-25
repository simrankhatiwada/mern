const { verifyToken } = require("../lib/jwt");

const isAuthenticated = async (req, res, next) => {
        const token= req.headers.authorization;

        if(!token){
            res.status(401).json({
                message: "Token is required",
            });
            return;
        }

        const validToken = token.split(" ")[1];


        const isVerifiedToken = verifyToken(validToken);

        if(isVerifiedToken.type !== "access"){
            return res.status(401).json({
                message: "Invalid Token",
            });
        }

        if(!isVerifiedToken){
            res.status(401).json({
                message: "Invalid Token",
            });
        }

        req.id = isVerifiedToken.id;
    next()
}


module.exports = isAuthenticated;