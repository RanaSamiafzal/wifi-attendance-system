import mongoose, { isValidObjectId } from "mongoose"
import { User } from "../models/user.model.js"
import { Subscription } from "../models/subscription.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/aysncHandler.js"


const toggleSubscription = asyncHandler(async (req, res) => {
    const { channelId } = req.params
    const subscriberId = req.user._id
    // TODO: toggle subscription

    if (!mongoose.Types.ObjectId.isValid(channelId)) {
        throw new ApiError(400, 'Invalid Channel Id')
    }

    if (subscriberId.toString() === channelId.toString()) {
        throw new ApiError(400, 'You cannot subscribe to your channel')
    }

    const existingSubscription = await Subscription.findOne({
        subscriber: subscriberId,
        channel: channelId
    })

    if (existingSubscription) {
        // Unsubscribe
        await Subscription.findByIdAndDelete(existingSubscription._id)
        return res
            .status(200)
            .json(
                new ApiResponse(200, null, 'Unsubscribed successfully')
            )
    }

    // Subscribe
    const subscription = await Subscription.create({
        subscriber: subscriberId,
        channel: channelId
    })

    if (!subscription) {
        throw new ApiError(500, 'Something went wrong')
    }

    return res
        .status(201)
        .json(
            new ApiResponse(201, subscription, 'Subscribed successfully')
        )

})

// controller to return subscriber list of a channel
const getUserChannelSubscribers = asyncHandler(async (req, res) => {
    const { channelId } = req.params



    if (!mongoose.Types.ObjectId.isValidObjectId(channelId)) {
        throw new ApiError(400, 'Invalid Channel Id')
    }


    const subscriberCount = await Subscription.aggregate([
        {
            $match: {
                channel: new mongoose.Types.ObjectId(channelId)
            }
        },
        {
            $count: 'totalSubscriber'
        }
    ])

    console.log(subscriberCount);

    const totalSubscriber = subscriberCount[0]?.totalSubscriber || 0


    const subscribers = await Subscription.aggregate([

        {
            $match: {
                channel: new mongoose.Types.ObjectId(channelId)
            }
        },
        {
            $lookup: {
                from: 'users',
                localField: 'subscriber',
                foreignField: '_id',
                as: 'subscriber'
            }
        },
        {
            $unwind: '$subscriber'
        },
        {
            $project: {
                _id: 1,
                createdAt: 1,
                subscriber: {
                    "subscriber._id": 1,
                    "subscriber.username": 1,
                    "subscriber.avatar": 1
                }
            }
        }
    ])


    return res
        .status(200)
        .json(
            new ApiResponse(200, { subscribers, totalSubscriber }, 'Subscribers list fetched successfully')
        )

})

// controller to return channel list to which user has subscribed
const getSubscribedChannels = asyncHandler(async (req, res) => {
    const { subscriberId } = req.params

    if (!mongoose.Types.ObjectId.isValid(subscriberId)) {
        throw new ApiError(400, 'Invalid subscriber Id')
    }

    const channels = await Subscription.aggregate([
        {
            $match: {
                subscriber: new mongoose.Types.ObjectId(subscriberId)
            }
        },
        {
            $lookup: {
                from: 'users',
                localField: 'channel',
                foreignField: '_id',
                as: 'channel'
            }
        },
        {
            $unwind: '$channel'
        },
        {
            $project: {
                _id: 0,
                subscribedAt: "$createdAt",
                channel: {
                    _id: "$channel._id",
                    username: "$channel.username",
                    avatar: "$channel.avatar",
                }
            }
        }
    ])


    return res
        .status(200)
        .json(
            new ApiResponse(200, channels, 'Subscribed Channel fetched successfully')
        )

})


export {
    toggleSubscription,
    getUserChannelSubscribers,
    getSubscribedChannels
}


