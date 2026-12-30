const Record = require('../models/Record');
const definitions = require('../utils/resources');
const audit = require('../services/audit');
const Notification = require('../models/Notification');

exports.list = async (req,res,next) => {
  try {
    const { resource } = req.params;
    if (!definitions[resource]) return res.status(404).json({message:'Unknown resource'});
    const page=Math.max(1,Number(req.query.page)||1), limit=Math.min(100,Math.max(1,Number(req.query.limit)||20));
    const filter={resource};
    if(req.query.search) filter.$or=definitions[resource].fields.map(f=>({[`data.${f}`]:{$regex:String(req.query.search),$options:'i'}}));
    if(req.query.status) filter['data.status']=req.query.status;
    if(req.query.flightNumber) filter['data.flightNumber']=req.query.flightNumber;
    const sortField=definitions[resource].fields.includes(req.query.sortBy)?`data.${req.query.sortBy}`:'createdAt';
    const sortOrder=req.query.order==='asc'?1:-1;
    const [items,total]=await Promise.all([Record.find(filter).sort({[sortField]:sortOrder}).skip((page-1)*limit).limit(limit),Record.countDocuments(filter)]);
    res.json({items,total,page,pages:Math.ceil(total/limit),fields:definitions[resource].fields});
  } catch(e){next(e);}
};
exports.create = async (req,res,next) => {
  try {
    const {resource}=req.params, def=definitions[resource];
    if(!def) return res.status(404).json({message:'Unknown resource'});
    const data={};
    for(const f of def.fields) if(req.body[f]!==undefined) data[f]=req.body[f];
    if(resource==='flights' && data.totalSeats!==undefined && data.availableSeats===undefined) data.availableSeats=data.totalSeats;
    if(resource==='bookings' && !data.pnr) data.pnr='PNR'+Date.now().toString(36).toUpperCase()+Math.random().toString(36).slice(2,5).toUpperCase();
    if(resource==='baggage' && !data.tagId) data.tagId='BAG'+Date.now().toString(36).toUpperCase();
    if(resource==='support' && !data.ticketId) data.ticketId='TKT'+Date.now().toString(36).toUpperCase();
    const item=await Record.create({resource,data,createdBy:req.user._id,updatedBy:req.user._id});
    await audit(req,'CREATE',resource,item._id,data);
    if(['bookings','disruptions','rebookings','baggage','refunds'].includes(resource)) {
      const n=await Notification.create({user:req.user._id,title:`${def.label} updated`,message:`A new ${def.label.toLowerCase()} record was created.`,relatedResource:resource,relatedId:String(item._id)});
      req.io?.to(`user:${req.user._id}`).emit('notification:new',n);
    }
    res.status(201).json({item});
  } catch(e){next(e);}
};
exports.update = async (req,res,next) => {
  try {
    const {resource,id}=req.params, def=definitions[resource];
    if(!def) return res.status(404).json({message:'Unknown resource'});
    const item=await Record.findOne({resource,_id:id});
    if(!item) return res.status(404).json({message:'Record not found'});
    const before={...item.data.toObject?.() || item.data};
    for(const f of def.fields) if(req.body[f]!==undefined) item.data.set ? item.data.set(f,req.body[f]) : item.data[f]=req.body[f];
    item.updatedBy=req.user._id; await item.save();
    await audit(req,'UPDATE',resource,item._id,{before,after:item.data});
    res.json({item});
  } catch(e){next(e);}
};
exports.remove = async (req,res,next) => {
  try {
    const {resource,id}=req.params;
    const item=await Record.findOneAndDelete({resource,_id:id});
    if(!item) return res.status(404).json({message:'Record not found'});
    await audit(req,'DELETE',resource,id,item.data);
    res.json({message:'Record deleted'});
  } catch(e){next(e);}
};
exports.dashboard = async (req,res,next) => {
  try {
    const count=async r=>Record.countDocuments({resource:r});
    const statuses=async r=>Record.aggregate([{$match:{resource:r}},{$group:{_id:'$data.status',count:{$sum:1}}}]);
    const [flights,passengers,bookings,aircraft,airports,delayed,cancelled,confirmed,checkedIn,boarded,missingBags,pendingRefunds,flightStatuses,bookingStatuses,baggageStatuses]=await Promise.all([
      count('flights'),count('passengers'),count('bookings'),count('aircraft'),count('airports'),
      Record.countDocuments({resource:'flights','data.status':'Delayed'}),Record.countDocuments({resource:'flights','data.status':'Cancelled'}),
      Record.countDocuments({resource:'bookings','data.status':'Confirmed'}),Record.countDocuments({resource:'checkins','data.status':'Checked In'}),
      Record.countDocuments({resource:'boarding','data.status':'Boarded'}),Record.countDocuments({resource:'baggage','data.status':'Missing'}),
      Record.countDocuments({resource:'refunds','data.status':'Pending'}),statuses('flights'),statuses('bookings'),statuses('baggage')
    ]);
    res.json({stats:{flights,passengers,bookings,aircraft,airports,delayed,cancelled,confirmed,checkedIn,boarded,missingBags,pendingRefunds},charts:{flightStatuses,bookingStatuses,baggageStatuses}});
  } catch(e){next(e);}
};
exports.notifications = async (req,res,next) => {
  try { const items=await Notification.find({$or:[{user:req.user._id},{user:null}]}).sort({createdAt:-1}).limit(100); res.json({items}); } catch(e){next(e);}
};
exports.markNotification = async (req,res,next) => {
  try { const n=await Notification.findOneAndUpdate({_id:req.params.id,user:req.user._id},{read:true},{new:true}); if(!n)return res.status(404).json({message:'Notification not found'}); res.json({item:n}); } catch(e){next(e);}
};
