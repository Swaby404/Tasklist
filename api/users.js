 import express from "express";
 const router = express.Router();   
 export default router;
 
import { createUser, getUsernameAndPassword } from "#db/queries/users";
import requireBody from "#middleware/requireBody";
import { createToken } from "#utils/jwt";
import e from "express";


router
.route("/register")
.post(requireBody(["username", "password"]), async (req, res, next) => {
  const { username, password } = req.body;
  const user = await createUser(username, password);
  const token = createToken({ id: user.id, username: user.username });
  res.status(201).send(token);
  next(e);
});

router
.route("/login")
.post(requireBody(["username", "password"]), async (req, res) => {
  const { username, password } = req.body;
  const user = await getUsernameAndPassword(username, password);
  if (!user) return res.status(401).send("Invalid username or password.");
  const token = createToken({ id: user.id, username: user.username });
  res.send(token);
});
    