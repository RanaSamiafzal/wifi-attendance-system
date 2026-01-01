import mongoose from "mongoose"
import { Like } from "../models/like.model.js"
import { Video } from "../models/video.model.js"
import { Comment } from "../models/comment.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/aysncHandler.js"

const toggleVideoLike = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    //TODO: toggle like on video


    if (!mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(400, 'Invalid video ID')
    }

      const video = await Video.findById(videoId)
    if (!video) {
        throw new ApiError(404, "Video not found");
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
                new ApiResponse(200, null, 'removed video like successfully ')
            )
    }

    // add  like 
    const like = await Like.create({
        video: videoId,
        likeBy: req.user._id
    })

    if (!like) {
        throw new ApiError(500, 'Something went wrong')
    }

    return res
        .status(201)
        .json(
            new ApiResponse(201, like, 'Liked video successfully')
        )

})

const toggleCommentLike = asyncHandler(async (req, res) => {
    const { commentId } = req.params
    //TODO: toggle like on comment

    if (!mongoose.Types.ObjectId.isValid(commentId)) {
        throw new ApiError(400, 'Invalid comment ID')
    }

    const comment = await Comment.findById(commentId);
    if (!comment) {
        throw new ApiError(404, "Comment not found");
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
                new ApiResponse(200, null, 'removed comment like successfully ')
            )
    }

    // add  like 
    const like = await Like.create({
        comment: commentId,
        likeBy: req.user._id
    })

    if (!like) {
        throw new ApiError(500, 'Something went wrong')
    }

    return res
        .status(201)
        .json(
            new ApiResponse(201, like, 'Liked comment successfully')
        )

})

const toggleTweetLike = asyncHandler(async (req, res) => {
    const { tweetId } = req.params
    //TODO: toggle like on tweet

    
}
)

const getLikedVideos = asyncHandler(async (req, res) => {
    //TODO: get all liked videos


})

export {
    toggleCommentLike,
    toggleTweetLike,
    toggleVideoLike,
    getLikedVideos
}