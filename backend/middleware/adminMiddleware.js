module.exports = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        error: "Unauthorized",
      });
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({
        error: "Admin access only",
      });
    }

    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Authorization failed",
    });
  }
};