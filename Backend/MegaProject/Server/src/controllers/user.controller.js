import { asyncHandler } from "../utils/aysncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { validationStatus } from "../utils/validationStatusCode.js";

const generateAccessAndRefreshTokens = async (userId) => {
    try {
        const user = await User.findById(userId);

        // generate tokens
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        // save the refresh token in database
        user.refreshToken = refreshToken;

        // when saving the user than the password field is also activating and expect a password from user  so we pass
        //validateBeforeSave to false so it will not validate the user at this time

        user.save({ validateBeforeSave: false });

        return {
            accessToken,
            refreshToken,
        };
    } catch (error) {
        throw new ApiError(
            validationStatus.internalError,
            "Something went wrong while generating  refresh and access user token"
        );
    }
};

const registerUser = asyncHandler(async (req, res) => {
    // get user details from frontend
    const { fullname, email, username, password } = req.body;

    // console.log(req.body);

    console.log("email", email);

    // validation - non empty
    if (
        [fullname, email, username, password].some((field) => {
            field?.trim() === "";
        })
    ) {
        throw new ApiError(validationStatus.badRequest, "All fields are required");
    }

    // Check the if its already existed : check with username , id

    const existedUser = await User.findOne({
        $or: [{ username }, { email }],
    });
    if (existedUser) {
        throw new ApiError(validationStatus.conflict, "User with Username and email already existed");
    }
    // OR
    // const ExistedUsername = User.findOne({ username })
    // if(ExistedUsername){
    //     throw new ApiError(409,"Username is already existed")
    // }

    // const ExistedEmail = User.findOne({ email })
    // if(ExistedEmail){
    //     throw new ApiError(409,"Email is already existed")
    // }

    // check for images - check  for avatar || avatar is compulsory

    // so multer gave us the access to the files on request and we take it optionally chain
    // and after we take avatar[0] because there is an object on avatar that have many options like png,jpg etc so we take first
    // after that   we get the access to the path of that avatar which the multer is uploaded
    const avatarLocalPath = req.files?.avatar[0]?.path;

    // console.log(req.files);

    let coverImageLocalPath;
    if (
        req.files &&
        req.files.coverImage &&
        Array.isArray(req.files.coverImage) &&
        req.files.coverImage.length > 0
    ) {
        coverImageLocalPath = req.files.coverImage[0].path;
    }

    if (!avatarLocalPath) {
        throw new ApiError(validationStatus.badRequest, "Avatar file is required");
    }

    // upload them into cloudinary - avatar uploading check
    const avatar = await uploadOnCloudinary(avatarLocalPath);
    const coverImage = await uploadOnCloudinary(coverImageLocalPath);

    if (!avatar) {
        throw new ApiError(validationStatus.badRequest, "Avatar file is required");
    }

    // create user object - create  entry in DB
    const user = await User.create({
        fullname,
        avatar: avatar.url,
        coverImage: coverImage?.url || "", // get coverImage optionally due to prevention of code break
        email,
        password,
        username: username.toLowerCase(),
    });
    // remove password and refresh token fields from response  and check if the user user is add or not
    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
    ); // in select method we add those fields that we don't want but with the minus sign

    // check for user creation
    if (!createdUser) {
        throw new ApiError(
            validationStatus.internalError,
            "Something went wrong while registering the user  "
        );
    }

    // return response
    return res
        .status(201)
        .json(new ApiResponse(validationStatus.created, createdUser, "User Created"));
});

const loginUser = asyncHandler(async (req, res) => {
    // get data from req.body
    // check if the fields are empty or not
    // check if username , email is existed
    // check the password against that username, email
    // access token and generate token
    // send tokens into cookies
    // send response

    const { email, username, password } = req.body;

    if (!username && !email) {
        throw new ApiError(validationStatus.badRequest, "username or email is required");
    }

    const user = await User.findOne({
        $or: [{ username }, { email }],
    });

    if (!user) {
        throw new ApiError(validationStatus.notFound, "User does not exists ");
    }

    // we already created this password check method in user model so in user instance we got this  method and using it to check
    // the password
    const isPasswordValid = await user.isPasswordCorrect(password);

    if (!isPasswordValid) {
        throw new ApiError(validationStatus.unauthorized, "Invalid user credentials");
    }

    // generating tokens

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
        user._id
    );

    // console.log("ACCESS TOKEN VALUE:", accessToken);
    // console.log("ACCESS TOKEN TYPE:", typeof accessToken);

    //  when we send information to user it has  unwanted fields, for example we do not send the
    // password to the user etc
    // we have already have reference of the user that is empty
    // so we have two options here :
    //     first is update user here
    //     second run anther query for database

    // we have to decide if this operation is expensive or not ?? what is  more suitable for action here

    const loggedInUser = await User.findById(user._id).select(
        "-password -refreshToken"
    ); // again find user and filter out some fields

    const options = {
        httpOnly: true,
        secure: false,
    };
    //  by default the cookies is modifies by anyone on frontend but by set these two attributes to true
    // then the cookies will only modifies from server

    return res
        .status(200)
        .cookie("accessToken", String(accessToken), options)
        .cookie("refreshToken", String(refreshToken), options)
        .json(
            new ApiResponse(
                validationStatus.ok,
                {
                    user: loggedInUser,
                    accessToken,
                    refreshToken,
                },
                "User logged In successfully"
            )
        );

    // so there is a question here that if we send the both tokens in cookie so why we send again
    // them in user ?
    // so in case that user want to save those tokens in local storage by own so that's why send them
    // in user also.
});

const logoutUser = asyncHandler(async (req, res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $unset: {
                refreshToken: 1, // this remove the field from the document 
            },
        },
        {
            new: true,
        }
    );

    const options = {
        httpOnly: true,
        secure: true,
    };

    return res
        .status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(new ApiResponse(validationStatus.ok, "User Logged Out"));
});

// now we create an endpoint for user that it will hit on that endpoint  when  access token is expired  so the user don't need to login every time
// so when the tokens are expired or get 401 request than hit on that endpoint and refresh the both tokens automatically

const refreshAccessToken = asyncHandler(async (req, res) => {
    const incomingRefreshToken =
        (await req.cookies.refreshToken) || req.body.refreshToken;

    if (!incomingRefreshToken) {
        throw new ApiError(validationStatus.unauthorized, "Unauthorized request");
    }

    try {
        const decodedToken = jwt.verify(
            incomingRefreshToken,
            process.env.REFRESH_TOKEN_SECRET
        );

        const user = await User.findById(decodedToken?._id);

        if (!user) {
            throw new ApiError(validationStatus.unauthorized, "Invalid refresh token");
        }

        if (incomingRefreshToken !== user?.refreshToken) {
            throw new ApiError(validationStatus.unauthorized, "Refresh Token is expired or Used");
        }

        const options = {
            httpOnly: true,
            secure: true,
        };

        const { accessToken, newRefreshToken } =
            await generateAccessAndRefreshTokens(user._Id);

        return res
            .status(200)
            .cookie("accessToken", accessToken, options)
            .cookie("refreshToken", newRefreshToken, options)
            .json(
                new ApiResponse(
                    validationStatus.ok,
                    { accessToken, refreshToken: newRefreshToken },
                    "Access token refreshed Successfully"
                )
            );
    } catch (error) {
        throw new ApiError(validationStatus.unauthorized, error?.message || "Invalid refresh token");
    }
});

const changeCurrentPassword = asyncHandler(async (req, res) => {
    const { oldPassword, newPassword } = req.body;

    // at this point  the user is already loggedIn that's why he
    // able to change his current password so we already created  req.user
    // and with we get the user by id
    const user = await User.findById(req.user?._id);

    // password check
    const isPasswordCorrect = await user.isPasswordCorrect(oldPassword);

    if (!isPasswordCorrect) {
        throw new ApiError(validationStatus.badRequest, "Invalid Password");
    }

    user.password = newPassword;
    await user.save({ validateBeforeSave: false });
    // so when the password id modified than we already  used a  pre method in user model
    // that  save the  new password after hashing it

    return res
        .status(200)
        .json(new ApiResponse(validationStatus.ok, {}, "Password Changed Successfully"));
});

const getCurrentUser = asyncHandler(async (req, res) => {
    return res
        .status(200)
        .json(new ApiResponse(validationStatus.ok, req.user, "Current user fetch Successfully"));
});

// NOTE !  if we update a files than we have to built another controller or method
// for that  that is the best practice
// reason : if we   get or  save complete user again than load is heavy
// so keep create separate separate method for text base data and  file update
const updateAccountDetails = asyncHandler(async (read, res) => {
    const { fullname, email } = req.body;

    if (!fullname || !email) {
        throw new ApiError(validationStatus.badRequest, "All fields are required");
    }

    // now updated that user and set the following fields
    // also chain the select method to avoid the password
    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                fullname: fullname,
                email: email,
            },
        },
        { new: true }
    ).select("-password");

    return res
        .status(200)
        .json(new ApiResponse(validationStatus.ok, user, "Account Details updated Successfully"));

    // this method is for updating text based data
});

const updateUserAvatar = asyncHandler(async (req, res) => {
    const avatarLocalPath = req.file?.path;

    if (!avatarLocalPath) {
        throw new ApiError(validationStatus.badRequest, "Avatar file is missing");
    }
    // file upload
    const avatar = await uploadOnCloudinary(avatarLocalPath);

    if (!avatar) {
        throw new ApiError(validationStatus.badRequest, "Something went wrong while uploading on avatar");
    }

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                avatar: avatar.url,
            },
        },
        {
            new: true, // this will return the new data after process
        }
    ).select("-password");

    return res
        .status(200)
        .json(new ApiResponse(validationStatus.ok, user, "Avatar Uploaded Successfully"));
});

const updateUserCoverImage = asyncHandler(async (req, res) => {
    const coverImageLocalPath = req.file?.path;

    if (!coverImageLocalPath) {
        throw new ApiError(validationStatus.badRequest, "coverImage file is missing");
    }
    // file upload
    const coverImage = await uploadOnCloudinary(coverImageLocalPath);

    if (!coverImage) {
        throw new ApiError(
            validationStatus.badRequest,
            "Something went wrong while uploading an coverImage"
        );
    }

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                coverImage: coverImage.url,
            },
        },
        {
            new: true, // this will return the new data after process
        }
    ).select("-password");

    return res
        .status(200)
        .json(new ApiResponse(validationStatus.ok, user, "Avatar Uploaded Successfully"));
});

const getUserChannelProfile = asyncHandler(async (req, res) => {
    // so when we get to went to the user profile or any profile of the channel we went on it bby using Url
    // so we user params  to get that user

    const { username } = req.params;

    // so if the  params is empty or any username is not there

    if (!username) {
        throw new ApiError(validationStatus.badRequest, "Username is missing");
    }

    // now write aggregate pipeline for that user

    const Channel = await User.aggregate([
        {
            $match: {
                username: username?.toLowerCase(),
            }
        },
        {
            $lookup: {
                from: "subscriptions",
                localField: "_id",
                foreignField: "channel",
                as: "subscribers"
            }
        },
        {
            $lookup: {
                from: "subscriptions",
                localField: "_id",
                foreignField: "subscriber",
                as: "subscribedTo"

            }
        },
        {
            $addFields: {
                subscribeCount: {
                    $size: "$subscribers" // used dollar sign because of field   
                },
                channelsSubscribedToCount: {
                    $size: "$subscribedTo"
                },
                isSubscribed: {
                    $cond: {
                        // $in operator  is check that condition in array and object both  
                        if: { $in: [req.user?._id, "$subscribers.subscriber"]},  // req.user ?  so user is already logged in we take it optionally
                        // so the subscriber is an and fields and also in between check that subscriber
                        then : true,
                        else : false

                        // if  that user is subscribed that pass true to frontend and if not pass false
                    }
                }
            }
        },
        // add fields is used to for those subscribers and subscribed count 
        // also check that is that user is subscribed to that channel or not, for that w used conditions
        {
            $project : {
                fullname : 1,
                username : 1,
                subscribeCount : 1,
                channelsSubscribedToCount : 1,
                avatar : 1,
                email : 1,
                createdAt: 1, 
            }
        } // project is used for selecting the fields that we gave to the user  for 
    ])
    // here we wrote the aggregation pipeline for user subscriber,
    // match is used to find the username from the database and gave us that whole object of that user
    // lookup is fro checking, we check subscriptions model from database and check  id for channel and saved as subscriber
    // NOTE !  aggregation pipeline is also called chaining method in which first aggregate pipeline is connected to the other by results
    // so the  output of first pipeline is set to the input of second ,


    if(!Channel?.length){
        throw new ApiError(validationStatus.notFound,"Channel does not exists")
    }

    return res
    .status(200)
    .json(
        new ApiResponse(validationStatus.ok,Channel[0],"User Channel fetched Successfully")
    )

});


const getWatchHistory = asyncHandler( async (req,res)=>{

    const user = await User.aggregate([
        {
            $match : {
                // _id :  req.user?._id  Note! don't use this while writing the pipeline because mongoose 
                // is not working here the aggregation pipeline are run directly to the DB 
                // SO  used that : 
                _id : new mongoose.Types.ObjectId(req.user._id) 
            }
        },
        {
            $lookup : {
                from : 'videos',
                localField : 'watchHistory',
                foreignField : '_id',
                as : "WatchHistory",
                pipeline : [
                    {
                        $lookup : {
                            from : 'User',
                            localField : 'owner',
                            foreignField : '_id',
                            as : "owner",
                            pipeline : [
                                {
                                    $project : {
                                        username : 1,
                                        fullname : 1,
                                        avatar : 1,
                                    }
                                }
                            ]
                        }
                    },
                    {
                        $addFields : {
                            owner : {
                                $first : '$owner'
                            }
                        }
                    }
                ]
            },
        }
    ])

    return res
    .status(200)
    .json(
        new ApiResponse(validationStatus.ok,user[0].watchHistory,'Watch Fetched successfully')
    )
})


export {
    registerUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    // user management Endpoints :
    changeCurrentPassword,
    getCurrentUser,
    updateAccountDetails,
    updateUserAvatar,
    updateUserCoverImage,
    generateAccessAndRefreshTokens,
    getUserChannelProfile,
    getWatchHistory
};
