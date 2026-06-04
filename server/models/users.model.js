import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: 'user',
        enum: ['admin', 'user']
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    authTokens: {
        userRegisteration: {
            otp: {
                type: Number,
                required: true,
                default: null
            },
            expires: {
                type: String,
                required: true,
                default: null
            }
        },
        passwordReset: {
            otp: {
                type: Number,
                required: true,
                default: null
            },
            expires: {
                type: String,
                required: true,
                default: null
            }
        }
    }
},
    {
        timestamps: true
    }


)

const User = mongoose.model('User', userSchema)

export default User