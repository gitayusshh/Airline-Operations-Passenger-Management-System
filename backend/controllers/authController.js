const User = require('../models/User');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const tokenFor = user => jwt.sign({ id:user._id, role:user.role }, process.env.JWT_SECRET, { expiresIn:process.env.JWT_EXPIRES_IN || '1d' });
const safe = user => ({ id:user._id, name:user.name, email:user.email, role:user.role, active:user.active });

exports.register = async (req,res,next) => {
  try {
    const { name,email,password } = req.body;
    if (!name || !email || !password || password.length < 8) return res.status(400).json({message:'Name, email and password (8+ characters) are required'});
    if (await User.findOne({email})) return res.status(409).json({message:'Email already registered'});
    const user = await User.create({name,email,password,role:'Airport Staff'});
    res.status(201).json({user:safe(user),token:tokenFor(user)});
  } catch(e){next(e);}
};
exports.login = async (req,res,next) => {
  try {
    const user = await User.findOne({email:String(req.body.email || '').toLowerCase()}).select('+password');
    if (!user || !user.active || !(await user.comparePassword(req.body.password || ''))) return res.status(401).json({message:'Invalid credentials or inactive account'});
    res.json({user:safe(user),token:tokenFor(user)});
  } catch(e){next(e);}
};
exports.me = (req,res) => res.json({user:safe(req.user)});
exports.updateProfile = async (req,res,next) => {
  try {
    const user = await User.findByIdAndUpdate(req.user._id,{name:req.body.name},{new:true,runValidators:true});
    res.json({user:safe(user)});
  } catch(e){next(e);}
};
exports.changePassword = async (req,res,next) => {
  try {
    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.comparePassword(req.body.currentPassword || ''))) return res.status(400).json({message:'Current password is incorrect'});
    if (!req.body.newPassword || req.body.newPassword.length < 8) return res.status(400).json({message:'New password must be at least 8 characters'});
    user.password = req.body.newPassword; await user.save();
    res.json({message:'Password changed. Please sign in again.'});
  } catch(e){next(e);}
};
exports.forgotPassword = async (req,res,next) => {
  try {
    const user = await User.findOne({email:req.body.email});
    if (!user) return res.json({message:'If the account exists, a reset request has been created'});
    const token = crypto.randomBytes(24).toString('hex');
    user.resetToken = crypto.createHash('sha256').update(token).digest('hex');
    user.resetTokenExpiry = Date.now()+15*60*1000; await user.save();
    res.json({message:'Demo reset token generated. In production deliver it by email.',demoResetToken:token});
  } catch(e){next(e);}
};
exports.resetPassword = async (req,res,next) => {
  try {
    const hash = crypto.createHash('sha256').update(req.body.token || '').digest('hex');
    const user = await User.findOne({resetToken:hash,resetTokenExpiry:{$gt:Date.now()}});
    if (!user) return res.status(400).json({message:'Reset token invalid or expired'});
    if (!req.body.password || req.body.password.length < 8) return res.status(400).json({message:'Password must be at least 8 characters'});
    user.password=req.body.password; user.resetToken=undefined; user.resetTokenExpiry=undefined; await user.save();
    res.json({message:'Password reset successful'});
  } catch(e){next(e);}
};
