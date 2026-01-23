import mongoose from "mongoose"
import { PlayList } from "../models/playlist.model.js"
import { Video } from '../models/video.model.js'
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { asyncHandler } from "../utils/aysncHandler.js"
import { validationStatus } from "../utils/validationStatusCode.js"


const createPlaylist = asyncHandler(async (req, res) => {
    const { name, description } = req.body
    //TODO: create playlist

    if (!name || !name.trim()) {
        throw new ApiError(validationStatus.badRequest, 'Playlist name is required')
    }

    if (description !== undefined && !description.trim()) {
        throw new ApiError(400, " PlayList description cannot be empty")
    }

    // Create playlist
    const playlist = await PlayList.create({
        name: name.trim(),
        description: playlistDescription,
        owner: req.user._id,
        videos: []
    })

    return res
        .status(validationStatus.created)
        .json(
            new ApiResponse(
                validationStatus.created,
                playlist,
                'PlayList created successfully'
            )
        )
})

const getUserPlaylists = asyncHandler(async (req, res) => {
    const { userId } = req.params
    //TODO: get user playlists

    if (!mongoose.Types.ObjectId.isValid(userId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid UserId')
    }

    const playlists = await PlayList.aggregate([
        {
            // get playlists of this user
            $match: {
                owner: new mongoose.Types.ObjectId(userId)
            }
        },
        {
            // join videos collection
            $lookup: {
                from: "videos",
                localField: "videos",
                foreignField: "_id",
                as: "videos"
            }
        },
        {
            // select only required fields
            $project: {
                name: 1,
                description: 1,
                videos: {
                    _id: 1,
                    title: 1,
                    thumbnail: 1,
                    duration: 1,
                    views: 1
                },
                createdAt: 1
            }
        },
        {
            // latest playlists first
            $sort: { createdAt: -1 }
        }
    ])

    return res
        .status(validationStatus.ok)
        .json(
            new ApiResponse(validationStatus.ok, playlists, 'User Playlist fetched successfully')
        )

})

const getPlaylistById = asyncHandler(async (req, res) => {
    const { playlistId } = req.params
    //TODO: get playlist by id

    if (!mongoose.Types.ObjectId.isValid(playlistId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid PlayList Id')
    }

    const playlist = await Playlist.aggregate([
        {
            $match: {
                _id: new mongoose.Types.ObjectId(playlistId)
            }
        },
        {
            // populate playlist owner
            $lookup: {
                from: "users",
                localField: "owner",
                foreignField: "_id",
                as: "owner"
            }
        },
        {
            $unwind: 'owner'
        },
        {
            // populate videos
            $lookup: {
                from: "videos",
                localField: "videos",
                foreignField: "_id",
                as: "videos"
            }
        },
        {
            // shape final response
            $project: {
                name: 1,
                description: 1,
                createdAt: 1,
                owner: {
                    _id: 1,
                    username: 1,
                    avatar: 1
                },
                videos: {
                    _id: 1,
                    title: 1,
                    thumbnail: 1,
                    duration: 1,
                    views: 1,
                    createdAt: 1
                }
            }
        }
    ])


    if (!playlist.length) {
        throw new ApiError(404, "Playlist not found")
    }

    return res
        .status(validationStatus.ok)
        .json(
            new ApiResponse(
                validationStatus.ok,
                playlist[0],
                "Playlist fetched successfully"
            )
        )


})

const addVideoToPlaylist = asyncHandler(async (req, res) => {
    const { playlistId, videoId } = req.params

    if (mongoose.Types.ObjectId.isValid(playlistId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid PlayList Id')
    }

    if (mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid video Id')
    }

    const PlayList = await PlayList.findOne(playlistId)

    if (!PlayList) {
        throw new ApiError(validationStatus.notFound, 'playlist not found')
    }

    if (PlayList.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(validationStatus.unauthorized, 'Unauthorized Request')
    }

    const video = await Video.findOne(videoId)

    if (!video) {
        throw new ApiError(validationStatus.notFound, 'Video not found')
    }


    const AlreadyExists = PlayList.videos.some(
        v => v.toString() === videoId
    )

    if (AlreadyExists) {
        throw new ApiError(validationStatus.conflict, 'Video already exists in playlist')
    }

    PlayList.videos.push(videoId);

    await PlayList.save()

    return res
        .status(validationStatus.ok)
        .json(
            new ApiResponse(validationStatus.ok, PlayList, 'Video added to playlist successfully')
        )

})

const removeVideoFromPlaylist = asyncHandler(async (req, res) => {
    const { playlistId, videoId } = req.params
    // TODO: remove video from playlist

    if (mongoose.Types.ObjectId.isValid(playlistId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid PlayList Id')
    }

    if (mongoose.Types.ObjectId.isValid(videoId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid video Id')
    }

    const PlayList = await PlayList.findOne(playlistId)

    if (!PlayList) {
        throw new ApiError(validationStatus.notFound, 'playlist not found')
    }

    if (PlayList.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(validationStatus.unauthorized, 'Unauthorized Request')
    }

    const video = await Video.findOne(videoId)

    if (!video) {
        throw new ApiError(validationStatus.notFound, 'Video not found')
    }


    const videoIndex = PlayList.videos.findIndex(
        v => v.toString() === videoId
    )


    if (videoIndex === -1) {
        throw new ApiError(validationStatus.notFound, "Video not found in playlist")
    }


    PlayList.videos.splice(videoIndex, 1)

    await PlayList.save();


    // OR for production grade 

    //   await Playlist.findByIdAndUpdate(
    //     playlistId,
    //     { $pull: { videos: videoId } },
    //     { new: true }
    // )


    return res
        .status(validationStatus.ok)
        .json(
            new ApiResponse(validationStatus.ok, PlayList, 'Video removed from Playlist successfully')
        )



})

const deletePlaylist = asyncHandler(async (req, res) => {
    const { playlistId } = req.params
    // TODO: delete playlist

    if (mongoose.Types.ObjectId.isValid(playlistId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid PlayList Id')
    }


    const PlayList = await PlayList.findId(playlistId)

    if (!PlayList) {
        throw new ApiError(validationStatus.notFound, 'Playlist not found')
    }

    if (PlayList.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(validationStatus.unauthorized, "Unauthorized request")
    }

    await PlayList.findByIdAndDelete(playlistId)

    return res
        .status(validationStatus.ok)
        .json(
            new ApiResponse(validationStatus.ok, null, 'PLaylist deleted successfully')
        )


})

const updatePlaylist = asyncHandler(async (req, res) => {
    const { playlistId } = req.params
    const { name, description } = req.body
    //TODO: update playlist


    if (mongoose.Types.ObjectId.isValid(playlistId)) {
        throw new ApiError(validationStatus.badRequest, 'Invalid PlayList Id')
    }


    if (!name || !name.trim()) {
        throw new ApiError(400, "Playlist name is required")
    }
    if (description !== undefined && !description.trim()) {
        throw new ApiError(400, "Description cannot be empty")
    }

    const PlayList = await PlayList.findId(playlistId)

    if (!PlayList) {
        throw new ApiError(validationStatus.notFound, 'Playlist not found')
    }



    if (PlayList.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(validationStatus.unauthorized, "Unauthorized request")
    }


    PlayList.name = name.trim()

    if (description !== undefined) {
        PlayList.description = description.trim()
    }


    await PlayList.save()


    // or for production grade

    //     const playlist = await Playlist.findOneAndUpdate(
    //     { _id: playlistId, owner: req.user._id },
    //     {
    //         name: name.trim(),
    //         ...(description !== undefined && { description: description.trim() })
    //     },
    //     { new: true }
    // )


    return res
        .status(validationStatus.ok)
        .json(
            new ApiResponse(
                validationStatus.ok,
                PlayList,
                "Playlist updated successfully"
            )
        )




})

export {
    createPlaylist,
    getUserPlaylists,
    getPlaylistById,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
    deletePlaylist,
    updatePlaylist
}


