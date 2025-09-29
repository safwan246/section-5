import { MongoClient } from "mongodb";
const uri = "mongodb://localhost:27017/";
const client = new MongoClient(uri)




let db;
export let usercollections;

export async function connectdb() {
    if(db)return db;
    try {
        await client.connect()
        console.log("mongodb connected")

        db = client.db("college")
        usercollections = db.collection("users");
       

    } catch (error) {
        console.error(error)
    }
}











