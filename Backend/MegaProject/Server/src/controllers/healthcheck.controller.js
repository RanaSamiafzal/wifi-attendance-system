import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/aysncHandler.js"
import { validationStatus } from "../utils/validationStatusCode.js"


const healthCheck = asyncHandler(async (req, res) => {
    //TODO: build a healthcheck response that simply returns the OK status as json with a message
    return res
        .status(validationStatus.ok)
        .json(
            new ApiResponse(validationStatus.ok,'Server is healthy')
        )
})

export {
    healthCheck
    }


