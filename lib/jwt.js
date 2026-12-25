
const jwt = require("jsonwebtoken");
const payload = {
    id: "12345",
    name: "simran",
    bio: "hiehe"
};

const signToken = (payload, expiryTime) => {
    const token = jwt.sign(payload, "secret", {
        expiresIn: expiryTime,
    });
    return token;
};

const verifyToken = (token) => {
    try {
        const result = jwt.verify(token, "secret");
    return result;
        
    } catch (error) {
        throw new Error(error.message);
    }
};




module.exports = {
    signToken,
    verifyToken
};
