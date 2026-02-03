const jwt=require('jsonwebtoken');
function auth(req,res,next){
    const header=req.headers.authorization || '';

    const[scheme,token]=header.split(' ');
    if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Authorization header missing or malformed' });
  }
  try{
    const decoded=jwt.verify(token,process.env.JWT_SECRET);
    req.user={
        id:decoded.id,
        email:decoded.email,
    }
    return next()
  }catch (err) {
    console.error('JWT verification failed:', err);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}
module.exports = auth;
    

