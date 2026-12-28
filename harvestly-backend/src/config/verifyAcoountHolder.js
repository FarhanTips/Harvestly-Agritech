

export const verifyAdmin = async (req, res, next) => {
  if (req.user.userRole !== "admin") {
    return res.status(403).send({ msg: "Forbidden" });
  }
  next();
}


export const verifyOperator = async (req, res, next) => {
  if (req.user.userRole !== "operator") {
    return res.status(403).send({ msg: "Forbidden" });
  }
  next();
}


export const verifyUser = async (req, res, next) => {
  if (req.user.userRole !== "user") {
    return res.status(403).send({ msg: "Forbidden" });
  }
  next();
}

