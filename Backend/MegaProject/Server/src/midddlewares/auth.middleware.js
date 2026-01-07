import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/aysncHandler.js";
import jwt from 'jsonwebtoken'
import { validationStatus } from "../utils/validationStatusCode.js"


export const verifyJWT = asyncHandler(async (req, _, next) => {

    try {
      
          // get token from cookies 
        const token = req.cookies?.accessToken || req.header('Authorization')?.replace('Bearer ', '')

        if (!token) {
            throw new ApiError(validationStatus.unauthorized, "Unauthorized request")
        }

        // console.log("COOKIE TOKEN:", req.cookies?.accessToken);
        // console.log("AUTH HEADER:", req.headers.authorization);
        // console.log("FINAL TOKEN:", token, typeof token);


        // DECODE th token to verify to verify if from secret key 
        const decodeToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)



        const user = await User.findById(decodeToken?._id).select('-password -refreshToken')

        if (!user) {
            throw new ApiError(validationStatus.unauthorized, 'invalid access token')
        }

        req.user = user;

        next();


    } catch (error) {

        throw new ApiError(validationStatus.unauthorized, error?.message || 'Invalid Access token')
    }
})