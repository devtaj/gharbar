const express= require('express');
const roomDetails= require('../models/room_details_model');


const router= express.Router();
router.get('/', function(req, res){
    res.send("Dashboard");
})
router.get('/getroom',async function(req, res){
    const room= await roomDetails.find();
    res.json(room);
})

router.post('/addroom',async function(req, res){
    const newroomDetails= await new roomDetails ({
        id:req.body.id,
        userid:req.body.userid,
        roomtitle:req.body.roomtitle,
        roomdescription:req.body.roomdescription,
        roomtype:req.body.roomtype,
        roomcategory:req.body.roomcategory,
        address:req.body.address,
        price:req.body.price,
        facilitise:req.body.facilitise,
        image:req.body.image,
        status:req.body.status,
        date:req.body.date,
        // id:"12",
        // userid:"1",
        // roomtitle:"1",
        // roomdescription:"1",
        // roomtype:"1",
        // roomcategory:"1",
        // address:"1",
        // price:"1",
        // facilitise:"1",
        // image:"1",
        // status:"1",
        // date:"1",
    })
     await newroomDetails.save();
     res.json("room added Successfully!")
})
module.exports= router;