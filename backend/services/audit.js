const AuditLog = require('../models/AuditLog');
module.exports = async (req, action, resource, recordId, details={}) => {
  try {
    await AuditLog.create({ user:req.user?._id, userName:req.user?.name, action, resource, recordId:String(recordId || ''), details, ip:req.ip });
  } catch (e) { console.error('Audit write failed:', e.message); }
};
