const router=require('express').Router();
const User=require('../models/User');
const AuditLog=require('../models/AuditLog');
const {protect,allow}=require('../middleware/auth');
router.use(protect,allow('Super Admin'));
router.get('/users',async(req,res,next)=>{try{const users=await User.find().select('-password');res.json({items:users});}catch(e){next(e);}});
router.patch('/users/:id',async(req,res,next)=>{try{const allowed={};['role','active','name'].forEach(k=>{if(req.body[k]!==undefined)allowed[k]=req.body[k];});const user=await User.findByIdAndUpdate(req.params.id,allowed,{new:true,runValidators:true}).select('-password');if(!user)return res.status(404).json({message:'User not found'});res.json({user});}catch(e){next(e);}});
router.get('/audit-logs',async(req,res,next)=>{try{const page=Math.max(1,+req.query.page||1);const items=await AuditLog.find().sort({createdAt:-1}).skip((page-1)*50).limit(50);res.json({items});}catch(e){next(e);}});
module.exports=router;
