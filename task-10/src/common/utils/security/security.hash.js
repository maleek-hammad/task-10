import bcrypt from 'bcrypt'


export const createHash = async ({plaintext,salt} = {}) => {
    const hash = await bcrypt.hash(plaintext,salt)
    return hash
}

export const compare = async ({plaintext,ciphertext}={}) => {
    return await bcrypt.compare(plaintext,ciphertext)
}