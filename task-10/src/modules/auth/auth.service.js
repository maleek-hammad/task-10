import { ACCESS_TOKEN_SECRET_KEY, SALT_ROUND } from "../../../config/config.service.js";
import { compare, createHash, generateDecryption, generateEncryption } from "../../common/utils/index.js";
import { generateOTP, sendOTP } from "../../common/utils/security/otp.security.js";
import { UserModel ,create,createOne,findOne} from "../../DB/index.js";
import jwt from 'jsonwebtoken'

export const signup = async (inputs) => {
    const { email, password, userName, phone } = inputs;

    const checkUserExist = await findOne({
        model:UserModel,
        filter:{email}
    });
    
    if (checkUserExist) {
        throw new Error("confilct email");
    }
    const OTP = await generateOTP()
    await sendOTP(email,OTP);
    console.log(`otp : ${OTP}`);
    
    const user = await createOne({
        model:UserModel,
        data:{
            email,
            password : await createHash({plaintext:password,salt:SALT_ROUND}),
            userName,
            phone : await generateEncryption(phone)
        }
            

    });

    
    return user;
    }







    export const login = async (inputs) => {
    const { email, password } = inputs;
    const user = await findOne({
        model:UserModel,
        filter:{email}
    });
    if (!user) {
        throw new Error("invaild login");
    }
    if (await compare({plaintext:password,ciphertext:user.password})) {
        
    }
    user.phone = await generateDecryption(user.phone)
    const accessToken =  jwt.sign({sub:user._id},ACCESS_TOKEN_SECRET_KEY)
    return accessToken;
};
