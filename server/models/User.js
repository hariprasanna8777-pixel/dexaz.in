import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      match: [/.+@.+\..+/, 'Please provide a valid email address'],
    },
    phone: {
      type: String,
      trim: true,
    },
    college: {
      type: String,
      trim: true,
    },
    year: {
      type: String,
      enum: ['1st', '2nd', '3rd', '4th'],
    },
    branch: {
      type: String,
      trim: true,
    },
    interests: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ['interested', 'applied', 'enrolled', 'completed'],
      default: 'interested',
    },
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
export default User;
