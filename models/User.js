const mongoose=require("mongoose")

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true },
  email: { type: String, required: true, unique: true, trim: true },
  currentYear: { type: String, required: true ,trim:true}, 
  createdAt: { type: Date, default: Date.now },
  password: { type: String,required: true,trim: true},
  isAdmin:{type:Boolean,default:false},
});

const User = mongoose.models.User || mongoose.model("User", userSchema);

module.exports=User;
