import jwt from "jsonwebtoken";

export const protect = async(req, res, next) => {

    //get the bearer token from the request headers
    const authHeader = req.headers.authorization;

    //basic validation
    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({
            success: false,
            message: "Access Denied: No token provided!"
        })
    }

    //extract the token 
    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();

    } catch (error) {
        return res.status(403).json({
            success: false,
            message: "Invalid or Expired token",
            error: error.message,
        })
    };
};