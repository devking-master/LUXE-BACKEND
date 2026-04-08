const jwt = require('jsonwebtoken');

const ProtectRoutes = (req, res, next) => {
    const header = req.headers.authorization;
    console.log(header, "header");
    const token = header && header.split(" ")[1];
    console.log(token, "token");
    try {
        if (!token || token.split(".").length !== 3){
            return res.status(401).json({message: "Invalid or missing token"});
        }

        console.log(token, "token");
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log(decoded);
        req.user = decoded;
    } catch (error) {
        return res.status(500).json(error);
    }
    next();
};

const isAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({ message: "Access denied. Admins only." });
    }
    next();
};

const isStaff = (req, res, next) => {
  if (req.user.role !== "staff") {
    return res.status(403).json({ message: "Access denied. Staff only." });
  }
  next();
};

const isStaffOrAdmin = (req, res, next) => {
  if (req.user.role !== "admin" && req.user.role !== "staff") {
    return res.status(403).json({ message: "Access denied. Only staff or admins." });
  }
  next();
};


module.exports = {ProtectRoutes, isAdmin, isStaff, isStaffOrAdmin};