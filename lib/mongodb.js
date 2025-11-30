import mongoose from "mongoose"

const MONGO_URL = process.env.MONGO_URL;
if(!MONGO_URL) {
    console.warn("Mongo_URL is not set. Set it in .env");
}

let cached = global._mongo || {conn:null, promise:null};

export async function connectDB() {
    if(cached.conn) return cached.conn;
    if(!cached.promise){
        cached.promise = mongoose.connect(MONGO_URL, {
            dbName:process.env.MONGO_DB
        }).then((m)=> m)
    }
    cached.conn = await cached.promise;
    global._mongo = cached;
    return cached.conn
}


