const jwt = require('jsonwebtoken');


const authArtist = async (req, res, next) => {
    
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Unauthorized"
        })
    }
    
    try {
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
          
        if(decoded.role!=="artist"){
            return res.status(403).json({
                message: "You don't have to access to create"
            })
        };

        req.user = decoded;
         next();
    } catch (error) {
        console.log(error);
        res.status(401).json({
            message: "Unaothorized"
        });
    }
}

const authUser = async (req, res , next) => {
    
    const token = req.cookies.token;
    
    if(!token){
        return res.status(401).json({
            message : "Unaothorized"
        })
    };

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if(decoded.role !== "user"){
       return res.status(403).json({
        message : "You don't have access to listen musics"
       })
    }

    next();
}
module.exports = { authArtist , authUser};
