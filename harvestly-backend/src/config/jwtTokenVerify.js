

import 'dotenv/config';
import { createRemoteJWKSet, jwtVerify } from 'jose';


export const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  // console.log("authHeader:", authHeader);
  if (!authHeader) {
    return res.status(401).send({ msg: "No token" });
  }

  const token = authHeader.split(" ")[1];
  console.log(token);
  if (!token || token === "undefined") {
    return res.status(401).send({ msg: "Falsy token" });
  }


  const JWKS = createRemoteJWKSet(new URL(`${process.env.FRONTEND_URL}/api/auth/jwks`));

  try {
    const { payload } = await jwtVerify(token, JWKS);
    console.log(payload);
    req.user = payload;
    next();
  } catch (error) {
    return res.status(500).send({ msg: "Unauthorized or Server Error" });
  }
}

