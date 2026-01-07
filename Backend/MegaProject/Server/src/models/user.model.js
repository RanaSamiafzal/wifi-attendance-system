import mongoose, { Schema } from "mongoose";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"


const userSchema = new Schema(
    {
        username: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            index: true //  if we want to make filed searchable then apply set index true
        },
        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
        },
        fullname: {
            type: String,
            required: true,
            trim: true,
            index: true
        },
        avatar: {
            type: String, // cloudinary Url
            required: true
        },
        coverImage: {
            type: String, // cloudinary Url
        },
        watchHistory: [
            {
                type: Schema.Types.ObjectId,
                ref: "Video"
            }
        ],
        password: {
            type: String,
            required: [true, "Password is required"]
        },
        refreshToken: {
            type: String
        }
    },
    {
        timestamps: true
    }
)

// this is the built In pre hook we can use it for just before the during the execution as an middleware \
// like we want to hash the password before  saving into the  database 

userSchema.pre("save", async function () {

    if (!this.isModified('password')) return ;

    this.password = await bcrypt.hash(this.password, 10)
   
})




// we can also use methods here on this UserScheme and also built custom method as well
// like below we use create custom method of checking password

userSchema.methods.isPasswordCorrect = async function name(password) {
    return await bcrypt.compare(password, this.password)
}

// JWT

userSchema.methods.generateAccessToken =  function () {

     if (!process.env.ACCESS_TOKEN_SECRET) {
        throw new Error("ACCESS_TOKEN_SECRET is missing");
    }
    
    return  jwt.sign(
        {
            _id: this._id, 
            email: this.email,
            username: this.username,
            fullname: this.fullname
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }

    )
}
userSchema.methods.generateRefreshToken =  function () {
    return   jwt.sign(
        {
            _id: this._id,
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }

    ) 
}

export const User = mongoose.model('User', userSchema)

