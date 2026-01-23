import mongoose from "mongoose"
import { Tweet } from "../models/tweet.model.js"
import { User } from "../models/user.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/aysncHandler.js"
import { validationStatus } from "../utils/validationStatusCode.js"

const createTweet = asyncHandler(async (req, res) => {
    //TODO: create tweet
    const { content } = req.body

    if (!content || !content.trim()) {
        throw new ApiError(validationStatus.badRequest, 'Tweet content is required')
    }

    const tweet = await Tweet.create({
        content: content.trim(),
        owner: req.user._id
    })

    if (!tweet) {
        throw new ApiError(validationStatus.internalError, 'Failed while creating tweet')
    }

    return res
        .status(validationStatus.created)
        .json(
            new ApiResponse(validationStatus.created, tweet, 'Tweet created successfully')
        )
})

const getUserTweets = asyncHandler(async (req, res) => {
    // TODO: get user tweets
    const { userId } = req.params
    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 10
    const skip = (page - 1) * limit

    if (!mongoose.Types.ObjectId.isValid(userId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid User Id')
    }

    const userExists = await User.exists({ _id: userId })

    if (!userExists) {
        throw new ApiError(validationStatus.notFound, 'User not found')
    }


    const tweets = await Tweet.aggregate([
        {
            $match: {
                owner: new mongoose.Types.ObjectId(userId)
            }
        },
        {
            $sort: {
                createdAt: -1
            }
        },
        {
            $skip: skip
        },
        {
            $limit: limit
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
            $unwind: '$owner'
        },
        {
            $project: {
                content: 1,
                createdAt: 1,
                updatedAt: 1,
                owner: {
                    _id: '$owner._id',
                    username: '$owner.username',
                    avatar: '$owner.avatar'
                }
            }
        }
    ])

    const totalTweets = await Tweet.countDocuments({ owner: userId })


    return res
        .status(validationStatus.ok)
        .json(
            new ApiResponse(
                validationStatus.ok,
                {
                    tweets,
                    pagination: {
                        totalTweets,
                        currentPage: page,
                        totalPages: Math.ceil(totalTweets / limit),
                        limit
                    }
                },
                'Tweets fetched successfully')
        )
})

const updateTweet = asyncHandler(async (req, res) => {
    //TODO: update tweet
    const { tweetId } = req.params
    const { content } = req.body

    if (!mongoose.Types.ObjectId.isValid(tweetId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid tweet Id')
    }

    if (!content || !content.trim()) {
        throw new ApiError(validationStatus.badRequest, 'Tweet content is required')
    }

    const tweet = await Tweet.findById(tweetId)

    if (!tweet) {
        throw new ApiError(validationStatus.notFound, 'Tweet not found')
    }

    if (tweet.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(validationStatus.forbidden, 'Unauthorized request')
    }

    tweet.content = content.trim()

    await tweet.save()

    return res
        .status(validationStatus.ok)
        .json(
            new ApiResponse(validationStatus.ok, tweet, 'Tweet updated successfully')
        )


    // or short way 

    // const tweet = await Tweet.findOneAndUpdate(
    //     { _id: tweetId, owner: req.user._id },
    //     { content: content.trim() },
    //     { new: true }
    // )


})

const deleteTweet = asyncHandler(async (req, res) => {
    //TODO: delete tweet
    const { tweetId } = req.params

    if (!mongoose.Types.ObjectId.isValid(tweetId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid tweet Id')
    }

    // const tweet = await Tweet.findOneAndDelete(
    //     { _id: tweetId, owner: req.user._id },
    // )

    // if (!tweet) {
    //     throw new ApiError(
    //         validationStatus.forbidden,
    //         'Tweet not found or unauthorized'
    //     )
    // }

    const tweet = await Tweet.findOne(tweetId)

    if(!tweet){
        throw new ApiError(validationStatus.notFound,'Tweet not found')
    }

    
    if (tweet.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(validationStatus.forbidden, 'Unauthorized request')
    }

        await tweet.deleteOne()


    await Like.deleteMany({ tweet: tweetId });



    return res
        .status(validationStatus.ok)
        .json(
            new ApiResponse(validationStatus.ok, null, 'Tweet deleted successfully')
        )

})

export {
    createTweet,
    getUserTweets,
    updateTweet,
    deleteTweet
}