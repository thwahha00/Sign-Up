var db =require('../config/connection')
var collection=require('../config/collection')

module.exports={
    doSignup:(userData)=>{
        return new Promise(async(resolve,reject)=>{
            db.get().collection(collection.USER_DATA).insertOne(userData).then((response) => {
                resolve(response.insertedId)
       
        })
        // db.get().collection(collection.USER_DATA).insertOne(userData).then((data) => {
        // callback(data.insertedId)
    })}
}