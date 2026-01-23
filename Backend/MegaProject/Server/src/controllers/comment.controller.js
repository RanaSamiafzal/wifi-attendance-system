import mongoose from "mongoose"
import { Comment } from "../models/comment.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/aysncHandler.js"
import { validationStatus } from "../utils/validationStatusCode.js"
import { Video } from "../models/video.model.js"

const getVideoComments = asyncHandler(async (req, res) => {
    //TODO: get all comments for a video
    const { videoId } = req.params
    const { page = 1, limit = 10 } = req.query

    if (!mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid video ID')
    }

    const video = await Video.findOne(videoId)

    if (!video) {
        throw new ApiError(validationStatus.notFound, 'Video does not exists')
    }


    // pagination 
    const skip = (page - 1) * limit



    const comments = Comment.aggregate([
        {
            $match: {
                video: new mongoose.Types.ObjectId(videoId)
            }
        },
        {
            $lookup: {
                from: 'users',
                localField: 'owner',
                foreignField: '_id',
                as: 'owner'

            }
        },
        {
            $unwind: 'owner'
        },
        {
            $project: {
                content: 1,
                createdAt: 1,
                owner: {
                    _id: "$owner._id",
                    username: "$owner.username",
                    avatar: "$owner.avatar"
                }
            }
        },
        {
            $sort: {
                createdAt: -1
            }
        },

        // pagination 
        {
            $skip: skip
        },
        {
            $limit: Number(limit)
        }
    ])

    return res
        .status(200)
        .json(
            new ApiResponse(validationStatus.ok, comments, 'video comments fetched successfully')
        )

})

const addComment = asyncHandler(async (req, res) => {
    // TODO: add a comment to a video
    const { videoId } = req.params
    const { content } = req.body

    if (!mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid video ID')
    }

    const video = await Video.findOne(videoId)

    if (!video) {
        throw new ApiError(validationStatus.notFound, 'Video does not exists')
    }

    if (!content || content.trim() === "") {
        throw new ApiError(validationStatus.badRequest, 'Comment content is required')
    }

    const comment = await Comment.create({
        content: content,
        video: videoId,
        owner: req.user._id
    })

    if (!comment) {
        throw new ApiError(validationStatus.internalError, "Failed to create comment")
    }

    return res
        .status(validationStatus.created)
        .json(
            new ApiResponse(validationStatus.created, comment, "Comment added successfully")
        )


})

const updateComment = asyncHandler(async (req, res) => {
    // TODO: update a comment
    const { content } = req.body
    const { commentId } = req.params


    if (!mongoose.Types.ObjectId.isValid(commentId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid comment ID')
    }


    //  Validate content
    if (!content || !content.trim()) {
        throw new ApiError(validationStatus.badRequest, "Comment content is required");
    }


    const comment = await Comment.findById(commentId);

    if (!comment) {
        throw new ApiError(validationStatus.notFound, "Comment not found");
    }



    // Check authorization 
    if (comment.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(validationStatus.forbidden, 'Unauthorized request')
    }


    //  Update comment content
    comment.content = content.trim();
    await comment.save();


    return res
        .status(200)
        .json(
            new ApiResponse(validationStatus.ok, comment, "Comment updated successfully")
        )


})

const deleteComment = asyncHandler(async (req, res) => {
    // TODO: delete a comment

    const { commentId } = req.params

    if (!mongoose.Types.ObjectId.isValid(commentId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid comment ID')
    }



    const comment = await Comment.findById(commentId);

    if (!comment) {
        throw new ApiError(validationStatus.notFound, "Comment not found");
    }

    // 3️⃣ Fetch related video (for video owner authorization)
    const video = await Video.findById(comment.video);

    if (!video) {
        throw new ApiError(validationStatus.notFound, "Video not found");
    }



    // Check comment owner and video owner authorization 
    if (comment.owner.toString() !== req.user._id.toString() && video.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(validationStatus.forbidden, 'Unauthorized request')
    }


// “Delete THIS verified comment I’m holding”
    await comment.deleteOne()


    await Like.deleteMany({ comment: commentId });

    return res
    .status(validationStatus.ok)
    .json(
        new ApiResponse(
            validationStatus.ok,
            null,
            "Comment deleted successfully"
        )
    );

})

export {
    getVideoComments,
    addComment,
    updateComment,
    deleteComment
}


