const express=require("express");
const User=require("../models/User");

const router=express.Router();

router.post("/",async(req,res)=>{
   try{
     const {name,age,email,password,currentYear}=req.body;

     if(!name || !age || !email || !password || !currentYear){
        return res.status(400).json({
          error:"All fields are required!"
        });
     }

     const existingUser=await User.findOne({email});

     if(existingUser){
        return res.status(400).json({
          error:"Email already exists!"
        });
     }

     const user=new User({
        name,
        age,
        email,
        password,
        currentYear
     });

     await user.save();

     res.status(201).json(user);

   }catch(err){
      res.status(400).json({
        error:err.message
      });
   }
});

router.post("/login",async(req,res)=>{
  try{

    const {email,password}=req.body;

    if(!email || !password){
      return res.status(400).json({
        error:"All fields are required"
      });
    }

    const user = await User.findOne({email});

    if(!user){
      return res.status(404).json({
        error:"User not found"
      });
    }

    if(user.password !== password){
      return res.status(400).json({
        error:"Invalid password"
      });
    }

    res.status(200).json({
      _id:user._id,
      name:user.name,
      email:user.email,
      currentYear:user.currentYear,
      isAdmin:user.isAdmin
    });

  }catch(err){
    res.status(500).json({
      error:err.message
    });
  }
});

router.get("/",async(req,res)=>{
    try{
        const users=await User.find().sort({
          createdAt:-1
        });

        res.json(users);

    }catch(err){
        res.status(500).json({
          error:err.message
        });
    }
});

router.get("/:id",async(req,res)=>{
    try{
        const user=await User.findById(req.params.id);

        if(!user){
            return res.status(404).json({
              message:"User not found!"
            });
        }

        res.json(user);

    }catch(err){
        res.status(500).json({
          error:err.message
        });
    }
});

router.put("/:id",async(req,res)=>{
  try{
    const user=await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new:true}
    );

    if(!user){
        return res.status(404).json({
          error:"User not found"
        });
    }

    res.json(user);

  }catch(err){
    res.status(400).json({
      error:err.message
    });
  }
});

router.delete("/:id",async(req,res)=>{
    try{
        const user=await User.findByIdAndDelete(req.params.id);

        if(!user){
          return res.status(404).json({
            error:"User not found"
          });
        }

        res.json({
          message:"User deleted successfully"
        });

    }catch(err){
      res.status(400).json({
        error:err.message
      });
    }
});

module.exports=router;