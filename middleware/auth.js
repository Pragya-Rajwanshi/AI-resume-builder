import jwt from "jsonwebtoken";

export default function (req, res, next) {
  const header = req.headers.authorization;

  if (!header)
    return res.status(401).json({ message: "Missing Authorization header" });

  const token = header.split(" ")[1];

  if (!token)
    return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

