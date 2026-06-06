import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({

    fullname: {
        type: String,
        required: true
    },
    phone: {
        type: String,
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
    authTokens: {
        userRegistration: {
            otp: {
                type: String,
                default: null
            },
            expires: {
                type: String,
                default: null
            }
        },
        passwordReset: {
            otp: {
                type: String,
                default: null
            },
            expires: {
                type: String,
                default: null
            }
        }
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'pending'],
        default: 'pending'
    }
},
    {
        timestamps: true
    }


)

const User = mongoose.model('User', userSchema)

export default User