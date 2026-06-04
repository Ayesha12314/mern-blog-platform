import jwt from "jsonwebtoken";

export const protect = async (
  req,
  res,
  next
) => {
  let token;

  // Check token exists
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith(
      "Bearer"
    )
  ) {
    try {
      // Get token
      token =
        req.headers.authorization.split(
          " "
        )[1];

      // Verify token
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      // Save user id
      req.user = decoded.id;

      next();
    } catch (error) {
      res.status(401).json({
        message: "Not authorized",
      });
    }
  }

  if (!token) {
    res.status(401).json({
      message: "No token found",
    });
  }
};