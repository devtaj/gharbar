const express= require('express');
const bodyParser= require('body-parser');
const app = express();
const userRouter = require('./routes/routes');
const mongoose= require('mongoose');
app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());
const mongoDbPath= "mongodb+srv://officialdev:devtajpuriya@cluster0.byner.mongodb.net/roomdetails";
mongoose.connect(mongoDbPath).then(function(){ 
    app.use('/dashboard', userRouter);

})




app.listen(5000, function(){
    console.log("Server is running on port 5000");
})