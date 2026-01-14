import { Router } from "express";
import { authRoute } from "./modules/auth/routes/auth.route";
import { pollRoute } from "./modules/polls/routes/poll.route";
import { commentRoute } from "./modules/commets/routes/comment.route";
import { userRouter } from "./modules/users/routes/user.routes";

const router = Router();

router.get("/", (req, res) => res.status(200).json({ message: "servidor rondando" }));

router.use('/api/auth', authRoute)
router.use('/api/polls', pollRoute)
router.use('/api/comments', commentRoute)
router.use('/api/users', userRouter)

export { router };
