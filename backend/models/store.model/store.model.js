import mongoose from "mongoose";

const storeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    passward:{
      type:String
    },
    status:{
      type:String,
      default:"active"
    }
  },
  { timestamps: true }
);

const Store = mongoose.model("Store", storeSchema);

export default Store;