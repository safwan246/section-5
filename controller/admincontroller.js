import { usercollections } from "../db/mongoos.js";
import { finded } from "../services/userServices.js";
import { ObjectId } from "mongodb";

let result;
export async function userpage(req,res){
   result = await finded()
    res.render("adminhome",{users:result})
}


export async function enable(req,res){
    const  id = req.params; 
    console.log('params',req.params);
    
    await usercollections.updateOne(
        { _id: new ObjectId(id) },
        { $set: { status: "active" } }
    );

    return res.redirect('/admin/users');
}



export async function disable(req,res){
   const id = req.params;
   await usercollections.updateOne({
    _id:new ObjectId(id) },
    {$set: {status: "inactive" } }
   );
   return res.redirect('/admin/users');
}
