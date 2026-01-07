import mongoose from "mongoose"
import { Like } from "../models/like.model.js"
import { Video } from "../models/video.model.js"
import { Comment } from "../models/comment.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/aysncHandler.js"
import { validationStatus } from "../utils/validationStatusCode.js"

const toggleVideoLike = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    //TODO: toggle like on video


    if (!mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid video ID')
    }

    const video = await Video.findById(videoId)
    if (!video) {
        throw new ApiError(validationStatus.notFound, "Video not found");
    }


    const alreadyLiked = await Like.findOne({
        video: videoId,
        likeBy: req.user._id
    })

    if (alreadyLiked) {
        await Like.findByIdAndDelete(alreadyLiked._id)
        return res
            .status(200)
            .json(
            new ApiResponse(validationStatus.ok, null, 'removed video like successfully ')
            )
    }

    // add  like 
    const like = await Like.create({
        video: videoId,
        likeBy: req.user._id
    })

    if (!like) {
        throw new ApiError(validationStatus.internalError, 'Something went wrong')
    }

    return res
        .status(201)
        .json(
            new ApiResponse(validationStatus.created, like, 'Liked video successfully')
        )

})


const toggleCommentLike = asyncHandler(async (req, res) => {
    const { commentId } = req.params
    //TODO: toggle like on comment

    if (!mongoose.Types.ObjectId.isValid(commentId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid comment ID')
    }

    const comment = await Comment.findById(commentId);
    if (!comment) {
        throw new ApiError(validationStatus.notFound, "Comment not found");
    }


    const alreadyLiked = await Like.findOne({
        comment: commentId,
        likeBy: req.user._id
    })

    if (alreadyLiked) {
        await Like.findByIdAndDelete(alreadyLiked._id)
        return res
            .status(200)
            .json(
                new ApiResponse(validationStatus.ok, null, 'removed comment like successfully ')
            )
    }

    // add  like 
    const like = await Like.create({
        comment: commentId,
        likeBy: req.user._id
    })

    if (!like) {
        throw new ApiError(validationStatus.internalError, 'Something went wrong')
    }

    return res
        .status(201)
        .json(
            new ApiResponse(validationStatus.created, like, 'Liked comment successfully')
        )

})


const toggleTweetLike = asyncHandler(async (req, res) => {
    const { tweetId } = req.params
    //TODO: toggle like on tweet


    if (!mongoose.Types.ObjectId.isValid(tweetId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid Tweet ID')
    }

    const comment = await Comment.findById(tweetId);
    if (!comment) {
        throw new ApiError(validationStatus.notFound, "tweet not found");
    }


    const alreadyLiked = await Like.findOne({
        tweet: tweetId,
        likeBy: req.user._id
    })

    if (alreadyLiked) {
        await Like.findByIdAndDelete(alreadyLiked._id)
        return res
            .status(200)
            .json(
                new ApiResponse(validationStatus.ok, null, 'removed comment like successfully ')
            )
    }

    // add  like 
    const like = await Like.create({
        tweet: tweetId,
        likeBy: req.user._id
    })

    if (!like) {
        throw new ApiError(validationStatus.internalError, 'Something went wrong')
    }

    return res
        .status(201)
        .json(
            new ApiResponse(validationStatus.created, like, 'Liked comment successfully')
        )


})


const getLikedVideos = asyncHandler(async (req, res) => {
    //TODO: get all liked videos

    const user = req.user._id

    const likedVideos = await Like.aggregate([

        {
            $match: {
                likeBy: new mongoose.Types.ObjectId(user),
                video: { $exists: true }
            }
        },
        {
            $lookup: {
                from: 'videos',
                localField: 'video',
                foreignField: '_id',
                as: 'video'
            }
        },
        {
            $unwind: '$video'
        },
        {
            $match: {
                "video.isPublished": true
            }
        },
        {
            $sort: {
                createdAt: -1
            }
        }
    ])

    return res
        .status(200)
        .json(
            new ApiResponse(validationStatus.ok, likedVideos, 'Liked videos fetched successfully')
        )

})

export {
    toggleCommentLike,
    toggleTweetLike,
    toggleVideoLike,
    getLikedVideos
}



