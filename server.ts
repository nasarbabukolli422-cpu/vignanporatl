import express from "express";
import { createServer as createViteServer } from "vite";
import { WEEKLY_MENU, BUS_ROUTES, PORTAL_LINKS } from "./src/constants";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/menu", (req, res) => {
    res.json(WEEKLY_MENU);
  });

  app.get("/api/bus-routes", (req, res) => {
    res.json(BUS_ROUTES);
  });

  app.get("/api/portals", (req, res) => {
    res.json(PORTAL_LINKS);
  });

  // Simple login mock
  app.post("/api/login", (req, res) => {
    const { userId, userType } = req.body;
    if (userId) {
      res.json({ success: true, user: { userId, userType } });
    } else {
      res.status(400).json({ success: false, message: "User ID is required" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve static files from dist
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
