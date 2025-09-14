import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Protected route example for payroll system
  app.get("/api/employees", isAuthenticated, async (req, res) => {
    const userId = req.user?.claims?.sub;
    // TODO: Implement employee management
    res.json({ message: "Employee management endpoint", userId });
  });

  const httpServer = createServer(app);
  return httpServer;
}
