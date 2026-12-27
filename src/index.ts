import express from "express";
import { requireLogin } from "./auth";
import { updateUser } from "./users";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.put("/profile", requireLogin, async (req, res) => {
  const { name, bio } = req.body;

  await updateUser(req.user.id, { name, bio });

  res.json({ message: "Profile saved" });
});

app.listen(3000);
