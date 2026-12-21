import jwt from "jsonwebtoken";

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ") [1];

  console.log("extracted token here:", token);

  if(!token){return res.status(401).json({message: "Invalid or expired token"})};

  try { 
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    console.log("decoded user:", req.user);

    next();
  } catch (error) {
      return res.status(401).json({
        message: 'Invalid or expired token'
      });
    }
}
 

export default authenticate;