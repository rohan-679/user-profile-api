import type { NextFunction, Request, Response } from "express";
import { findUserByToken } from "./users";

declare global {
  namespace Express {
    interface Request {
      user: { id: string };
    }
  }
}

/** Lets the request through only if the user is signed in, and sets req.user. */
export async function requireLogin(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  const user = token ? await findUserByToken(token) : undefined;
  if (!user) return res.status(401).json({ error: "Please sign in" });
  req.user = user;
  next();
}
