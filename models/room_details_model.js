const mongoose= require('mongoose');


const roomSchema= mongoose.Schema({
    id:{
        type:String,
        required:true,
        unique:true,
    },
    userid:{
        type:String,
        required:true,
    },
    roomtitle:{
        type:String,
        required:true,
    },
    roomdescription:{
        type:String,
    },
    roomtype:{
        type:String,

    },
    roomcategory:{
        type:String,
    },
    address:{
        type:String,
    },
    price:{
        type:Number,
    },
    facilitise:{
        type:String,
    },
    image:{
        type:String,
    },
    status:{
        type:String,
        default:true,
    },
    date:{
        type:Date,
        default:Date.now,
    }
})
module.exports= mongoose.model("roomdetails", roomSchema);