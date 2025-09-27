const mongo=require('mongoose');


const userschema=new mongo.Schema({
    name:{
        type:String,
    
        required:true
    },
    dept:{
        type:String,
        required:true
    }
    ,
    register_no:{
         type:Number,
        required:true
    },
    year:{
        type:Number
    },
    role:{
        type:String,
        required:true
    },
    team_name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    personal_email: {
  type: String,
  required: true,
  unique: true  // optional, only if you want it to be unique
}

},{timestamps:true});

const User=mongo.model('user',userschema);


module.exports=User;