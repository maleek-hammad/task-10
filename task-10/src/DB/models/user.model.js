import mongoose from "mongoose";
import { genderEnum, providerEnum } from "../../common/enums/index.js";

const UserSchema = new mongoose.Schema({
    fristName:{
        type:String,
        required:true,
        minLength:[2,"cannot be less than 2 but you have entered {VALUE}"],
        maxLength:25,
        trim:true
    },
    lasttName:{
        type:String,
        required:true,
        minLength:[2,"cannot be less than 2 but you have entered {VALUE}"],
        maxLength:25,
        trim:true
    },
    email:{
        type : String,
        required:true,
        unique:true,
    },
    phone:{
        type:String
    },
    confirmEmail:{
        type:Date
    },
    changeCredintialsTime:{
        type:Date
    },
    password:{
        type:String,
        required:true
    },
    gender:{
        type:Number,
        enum:Object.values(genderEnum),
        default:genderEnum.Male
    },
    provider:{
        type:Number,
        enum:Object.values(providerEnum),
        default:providerEnum.System
    },
    profilePicture:{
        type:String
    },
    CoverProfilePicture:{
        type:[String]
    },
    

},{
    collection:"User",
    timestamps:true,
    strict:true,
    strictQuery:true,
    optimisticConcurrency:true,
    autoIndex:true,
    toJSON:{
        virtuals:true
    },
    toObject:{
        virtuals:true
    }
})

UserSchema.virtual('userName').set(function (values) {
    const [fristName,lasttName] = values.split(" ")
    this.set({fristName,lasttName})
}).get(function () {
    return this.fristName + " " + this.lasttName
})

export const UserModel = mongoose.models.User || mongoose.model("User",UserSchema) 