import {usercollections} from '../db/mongoos.js'
import bcrypt from "bcrypt";

export async function  usernameFind(email) {
    console.log(email);
    
     const user = await usercollections.findOne({email:email});
     console.log("user is",user);
     
     return user
}



export async function finded() {
    const user = await usercollections.find().toArray();
   return user
}



export async function insertion(email,username,password){
     const hashedPassword = await bcrypt.hash(password,10);  
     const User = await usercollections.insertOne(
    {
       username,
       email,
       password:hashedPassword,
       status : "inactive",
       role : "user"

    })
    console.log(User);
  
    
}




