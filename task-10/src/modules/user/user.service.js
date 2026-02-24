import { ACCESS_TOKEN_SECRET_KEY } from "../../../config/config.service.js";
import { findOne, UserModel } from "../../DB/index.js"
import jwt from "jsonwebtoken"

export const profile = async (token) => {
    const decodedData = jwt.decode(token)
    console.log(decodedData.sub);
    const verifiedData = jwt.verify(token,ACCESS_TOKEN_SECRET_KEY)
    
    const profile = await findOne({model:UserModel , filter:{_id : verifiedData.sub}})
    return profile
}
