import mongoose, { isValidObjectId } from "mongoose"
import { Video } from "../models/video.model.js"
import { User } from "../models/user.model.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/aysncHandler.js"
import { uploadOnCloudinary } from "../utils/cloudinary.js"
import { validationStatus } from "../utils/validationStatusCode.js"


const getAllVideos = asyncHandler(async (req, res) => {
    const {
        page = 1,
        limit = 10,
        query,
        sortBy = "createdAt",
        sortType = "asc",
        userId } = req.query
    //TODO: get all videos based on query, sort, pagination

    const matchStage = {
        isPublished: true
    }

    if (query) {
        matchStage.$or = [
            { title: { $regex: query, $options: "i" } },
            { description: { $regex: query, $options: "i" } }
        ]
    }

    // Filter by owner  or 
    //Filters videos by a specific user

    if (userId) {
        matchStage.owner = new mongoose.Types.ObjectId(userId);
    }


    const sortStage = {
        [sortBy]: sortType === "asc" ? 1 : -1
    };

    const aggregatePipeline = Video.aggregate([
        { $match: matchStage },

        {
            $lookup: {
                from: "users",
                localField: "owner",
                foreignField: "_id",
                as: "owner"
            }
        },
        // used to convert the owner array  into objects 
        { $unwind: "$owner" },

        {
            $project: {
                "owner.password": 0,
                "owner.refreshToken": 0
            }
        },

        { $sort: sortStage }
    ]);


    const options = {
        page: Number(page),
        limit: Number(limit)
    }

    const videos = await Video.aggregatePaginate(aggregatePipeline, options);


    return res
        .status(200)
        .json(
            new ApiResponse(validationStatus.ok, videos, "Videos fetched successfully")
        );

    // // Convert pagination values to numbers
    // const pageNumber = parseInt(page);
    // const limitNumber = parseInt(limit);
    // const skip = (pageNumber - 1) * limitNumber;

    // // Build filter object
    // const filter = {
    //     isPublished: true
    // };

    // // Search by title or description
    // if (query) {
    //     filter.$or = [
    //         { title: { $regex: query, $options: "i" } },
    //         { description: { $regex: query, $options: "i" } }
    //     ];
    // }

    // // Filter by user
    // if (userId) {
    //     filter.owner = userId;
    // }

    // // Sorting logic
    // const sortOrder = sortType === "asc" ? 1 : -1;
    // const sortOptions = { [sortBy]: sortOrder };

    // // Fetch videos
    // const videos = await Video.find(filter)
    //     .sort(sortOptions)
    //     .skip(skip)
    //     .limit(limitNumber)
    //     .populate("owner", "username avatar");

    // // Count total videos
    // const totalVideos = await Video.countDocuments(filter);

    // return res.status(200).json(
    //     new ApiResponse(200, {
    //         videos,
    //         currentPage: pageNumber,
    //         totalPages: Math.ceil(totalVideos / limitNumber),
    //         totalVideos
    //     }, "Videos fetched successfully")
    // );



})

const publishAVideo = asyncHandler(async (req, res) => {
    const { title, description } = req.body
    // TODO: get video, upload to cloudinary, create video

    if (!title || !description) {
        throw new ApiError(validationStatus.badRequest, "title and description  required!")
    }

    const videoLocalPath = req.files?.videoFile?.[0]?.path
    const thumbnailLocalPath = req.files?.thumbnail?.[0]?.path


    if (!videoLocalPath) {
        throw new ApiError(validationStatus.badRequest, "Video file is required");
    }


    if (!thumbnailLocalPath) {
        throw new ApiError(validationStatus.badRequest, 'Thumbnail required')
    }


    const videoUpload = await uploadOnCloudinary(videoLocalPath, 'video')
    if (!videoUpload?.url) {
        throw new ApiError(validationStatus.internalError, "Video upload failed");
    }



    const thumbnailUpload = await uploadOnCloudinary(thumbnailLocalPath, "image");

    if (!thumbnailUpload?.url) {
        throw new ApiError(validationStatus.internalError, 'thumbnail upload failed')
    }



    const video = await Video.create({
        title,
        description,
        videoFile: videoUpload.url,
        thumbnail: thumbnailUpload.url,
        duration: videoUpload.duration,
        owner: req.user._id,
        isPublished: true,

    })

    return res.status(201).json(
        new ApiResponse(validationStatus.created, video, "Video published successfully")
    );


})

const getVideoById = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    //TODO: get video by id


    if (!mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid video ID')
    }

    const video = await Video.findOne({
        _id: videoId,
        isPublished: true
    })

    if (!video) {
        throw new ApiError(validationStatus.notFound, 'Video not found')
    }

    // doubt ?? 
     video.views += 1;
    await video.save();

    return res
        .status(200)
        .json(
            new ApiResponse(validationStatus.ok, video, "Video fetched successfully")
        );

})

const updateVideo = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    const { title, description } = req.body ;
    //TODO: update video details like title, description, thumbnail

    //  Validate videoId
    if (!mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(validationStatus.badRequest, "Invalid video ID");
    }

    const video = await Video.findById(videoId)

    if (!video) {
        throw new ApiError(validationStatus.badRequest, 'Video not found')
    }

    // Check authorization 
    if (video.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(validationStatus.forbidden, 'Unauthorized request')
    }

    // updated text based data 
    if (title) video.title = title;
    if (description) video.description = description;


    // update thumbnail 
    const thumbnailLocalPath = req.files?.thumbnail?.[0]?.path;

    if (!thumbnailLocalPath) {
        throw new ApiError(validationStatus.badRequest, 'Thumbnail file missing')
    }

    const thumbnailUpload = await uploadOnCloudinary(thumbnailLocalPath, 'image')

    if (!thumbnailUpload) {
        throw new ApiError(validationStatus.badRequest, 'Uploading thumbnail failed')
    }


    await video.save({ validateBeforeSave: true });

    return res
        .status(200)
        .json(
            new ApiResponse(validationStatus.ok, video, 'Video details updated successfully')
        )
})

const deleteVideo = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    //TODO: delete videos


    //  Validate videoId
    if (!mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(validationStatus.badRequest, "Invalid video ID");
    }


    // Delete only if owner matches
    const video = await Video.findOneAndDelete({
        _id: videoId,
        owner: req.user._id
    });


    if (!video) {
        throw new ApiError(validationStatus.badRequest, 'Video not found')
    }

    return res
    .status(200)
    .json(
        new ApiResponse(validationStatus.ok,null,'Video deleted successfully')
    )


})

const togglePublishStatus = asyncHandler(async (req, res) => {
    const { videoId } = req.params

       //  Validate videoId
    if (!mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(validationStatus.badRequest, "Invalid video ID");
    }



    const video = await Video.findOne({
        _id :  videoId,
        owner : req.user._id
    })

       if (!video) {
        throw new ApiError(validationError.notFound, 'Video not found OR Unauthorized')
    }


    // toggle  video status 
    video.isPublished = !video.isPublished

    await video.save();

    return res
    .status(200)
    .json(
        new ApiResponse(validationStatus.ok, `Video ${video.isPublished ? "published" : "unpublished"} successfully`)
    )
    
})

export {
    getAllVideos,
    publishAVideo,
    getVideoById,
    updateVideo,
    deleteVideo,
    togglePublishStatus
}

