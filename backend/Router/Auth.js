const express=require('express');
const router=express.Router();

router.get('/test',(req,res)=>{
    res.json({message:"Auth test route"});
});
router.post('/register',require('../Controller/authController').registerUser);
router.post('/login',require('../Controller/authController').loginUser);
router.get("/google", require('../Controller/authController').googleLogin);

module.exports=router;