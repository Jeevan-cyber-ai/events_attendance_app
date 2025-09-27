const express=require('express');

const router=express.Router();
const upload = require("../Middleware/Upload");
const clubUpload= require("../Middleware/clubUpload");

const authMiddleware=require('../Middleware/authmiddleware');
router.get('/',(req,res)=>{
    res.json({message:"Auth test route"});
});

router.use(authMiddleware);
router.get("/clubs", require('../Controller/clubController').getClubs);
router.post('/register-clubs',clubUpload.single("image"),require('../Controller/clubController').registerClub);
router.post('/verify-club-password', require('../Controller/clubController').verifyClubPassword);
router.get("/clubs/:clubId", require('../Controller/clubController').getClubById);

module.exports=router;
