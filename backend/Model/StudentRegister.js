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
    qr:{
        type:String,
         default: null,
    }
    ,
    email:{
        type:String,
        required:true
    }, 
     eventId: {
    type: mongo.Schema.Types.ObjectId,
    ref: "Event", // link to Event
    required: true,
  },
    attend_status: {
      type: String,
      enum: ["present", "absent"],
      default: "absent"
    }
},{timestamps:true});

const StudentRegister=mongo.model('StudentRegister',userschema);


module.exports=StudentRegister;