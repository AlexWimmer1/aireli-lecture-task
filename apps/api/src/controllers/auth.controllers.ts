import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { PlatformUser } from "@enterprise-commerce/core/platform/types"
import { createUser } from "../models/User"


export const registerUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: "Email and password are required" });
      return;
    }

    const createdUser = await createUser({ email, password });

    if (!createdUser) {
      res.status(500).json({ error: "Failed to create user" });
      return;
    }

    res.status(201).json(createdUser);
  } catch (error) {
    console.error("registerUser controller error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};