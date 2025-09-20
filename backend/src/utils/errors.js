export function asyncHandler(fn){
  return (req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
}
export function notFound(req,res){ res.status(404).json({error:'Not found'}); }
export function errorHandler(err,req,res,next){
  console.error(err);
  res.status(500).json({error:'Server error'});
}
