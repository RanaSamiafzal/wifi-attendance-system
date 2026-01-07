import { Router } from "express";
import {
        toggleSubscription,
    getUserChannelSubscribers,
    getSubscribedChannels
} from '../controllers/subscription.controller.js'

import { verifyJWT } from "../midddlewares/auth.middleware.js";

const router = Router();

router.use(verifyJWT)



router.post('/c/:channelId/toggle',toggleSubscription)

router.get('/c/:channelId',getUserChannelSubscribers)

router.get('/u/:subscriberId',getSubscribedChannels)

export default router 