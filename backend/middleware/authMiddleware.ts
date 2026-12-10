import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import "dotenv/config";
const { JWT_SECRET } = process.env;

interface AuthUser {
  id: string;
  username: string;
  role: "admin" | "customer";
}

export function authenticateUser(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const authHeader = request.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return response.status(401).send({ message: "Authentication Required" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const user = jwt.verify(token, JWT_SECRET!) as AuthUser;
    response.locals.user = user;
  } catch {
    return response.status(401).send({ message: "Invalid or expired token" });
  }
  next();
}

export function requireAdmin(
  reqeust: Request,
  response: Response,
  next: NextFunction,
) {
  if (response.locals.user?.role !== "admin") {
    return response
      .status(403)
      .send({ message: "Administrator access required" });
  }
  next();
}
