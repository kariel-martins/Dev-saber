import { Router } from "express";
import { authRoute } from "./modules/auth/routes/auth.route";
import { pollRoute } from "./modules/polls/routes/poll.route";

const router = Router();

router.get("/", (req, res) => res.status(200).json({ message: "servidor rondando" }));

router.use('/api/auth', authRoute)
router.use('/api/polls', pollRoute)

export { router };
