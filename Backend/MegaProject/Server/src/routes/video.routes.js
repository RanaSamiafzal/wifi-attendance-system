import { Router } from "express";

import {
    getAllVideos,
    publishAVideo,
    getVideoById,
    updateVideo,
    deleteVideo,
    togglePublishStatus
} from '../controllers/video.controller.js'
import { upload } from '../midddlewares/multer.middleware.js'
import { verifyJWT } from "../midddlewares/auth.middleware.js";



const router = Router();

router.use(verifyJWT) // apply JWT to all routes of video at once

// publish a video 
router.post(
    '/publish',
    upload.fields([
        {
            name: 'videoFile',
            maxCount: 1
        },
        {
            name: 'thumbnail',
            maxCount: 1
        }
    ]),
    publishAVideo
)

router.get('/', getAllVideos)
router.get('/:videoId', getVideoById)

router.patch(
    '/:videoId',
    upload.fields([
        {
            name: 'thumbnail',
            maxCount: 1
        }
    ]),
    updateVideo
)
router.delete('/:videoId', deleteVideo)


router.patch('/:videoId/toggle-publish', togglePublishStatus)


export default router ;