import mongoose from "mongoose"
import { Video } from "../models/video.model.js"
import { Subscription } from "../models/subscription.model.js"
import { Like } from "../models/like.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/aysncHandler.js"
import { validationStatus } from "../utils/validationStatusCode.js"

const getChannelStats = asyncHandler(async (req, res) => {
    // TODO: Get the channel stats like total video views, total subscribers, total videos, total likes etc.
    const channelId = req.user._Id


    // get video status  total views , total videos 

    const videoStatus =  await  Video.aggregate([
        {
            $match :{
                channel :  new mongoose.Types.ObjectId(channelId)
            }
        },
        {
            // group is used for combining multiple docs into one  summarize  doc
            $group : {
                 _id: null,
                totalVideos: { $sum: 1 },
                totalViews: { $sum: "$views" }
            
            }
        },
    ])

    //  used countDocument  instead of paginate because we only need numbers don'y need full objects
    const totalSubscriber = Subscription.countDocuments({
        channel : channelId
    })


    const totalLikes = await Like.aggregate([
        {
            $lookup : {
                from : 'videos',
                localField : 'video',
                foreignField : '_id',
                as : 'video'
            }
        },
        {
            $unwind : 'video'
        },
        {
            $match : {
                "video.owner" : new mongoose.Types.ObjectId(channelId)
            }
        },
        {
            $count : 'totalLikes'
        }
    ])

    return res
    .status(validationStatus.ok)
    .json(
        new ApiResponse(
            validationStatus.ok,
            {
                totalVideos : videoStatus[0]?.totalVideos || 0,
                totalViews: videoStatus[0]?.totalViews || 0,
                totalSubscriber,
                totalLikes: totalLikes[0]?.totalLikes || 0
            },
            'Channel status fetched successfully'
        )
    )


})

const getChannelVideos = asyncHandler(async (req, res) => {
    // TODO: Get all the videos uploaded by the channel

    const channelId = req.user.Id

    if (!channelId) {
        throw new ApiError(validationStatus.badRequest, 'Channel Id is required')
    }

    const videos = await Video.find({
        owner: channelId
    }).sort({ createdAt: -1 })

    if (!videos) {
        throw new ApiError(validationStatus.internalError, 'Failed to et Videos')
    }

    return res
        .status(validationStatus.ok)
        .json(
            new ApiResponse(validationStatus.ok, videos || [], 'Videos fetched successfully')
        )

})


export {
    getChannelStats,
    getChannelVideos
}