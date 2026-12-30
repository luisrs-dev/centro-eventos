export default {
 id:'cdr-calendar',
 handler(router,{database}){
 router.get('/',async(req,res)=>{
 res.set('Cache-Control','no-store')
 const user=req.accountability?.user
 if(!user)return res.sendStatus(403)
 try{
 const allowed=await database('directus_users as u').join('directus_roles as r','r.id','u.role').where({'u.id':user,'u.status':'active','r.name':'Lectura web CDR'}).first('u.id')
 if(!allowed)return res.sendStatus(403)
 const {month,resource,mode,service}=req.query
 if(typeof month!=='string'||!/^20\d\d-(0[1-9]|1[0-2])$/.test(month)||[resource,mode,service].some(s=>s!==undefined&&(typeof s!=='string'||! /^[a-z0-9-]{1,100}$/.test(s))))return res.sendStatus(400)
 const {rows}=await database.raw('select cdr_calendar(?::date,?,?,?) as result',[month+'-01',resource??null,mode??null,service??null])
 if(!rows[0].result)return res.sendStatus(400)
 return res.json(rows[0].result)
 }catch{return res.sendStatus(503)}
 })
 }
}
