//creating a basic express server
import express from "express";
const app=express(); //creating a instance of a express app which will now conatins verything from routing midddlewares settings server logic an deevry thing   


app.use(express.json());//req.body only works if this line is written

//if we create all the four routes we have created a restful api,these are the CRUD routes ,but if our api is ststeless,has cleans urls ,give res in json,proper method usage like post only posts ,get only gets
//then it is a rest api ,also api are only the endpoints for commun of frontend and backend

// app.get("/",(req,res)=>  {//creating a basic get route,get route is for reading info
// res.send("hello everyone");
// });

// app.get("/user/:id",(req,res)=>  {//reading dynamic values from the req,what we type in the url in the browser id the parameters after /
//     // params =url ke ddynamic parts
// res.send(`User ID is ${req.params.id}`);//`` we use this to write both chars and js combind in the code {} this is used for js codes
// });


app.get("/search",(req,res)=>  {  //query =url me ? ke badd ke key value pair,this query is used for seraching filtering based on nay values
res.json(req.query);//res.json to send the res in json format key value pair
});

//creating a data ,data bhejna,here we are adding a new user at the /user endpoint
app.post("/user",(req,res) =>{
    console.log(req.body);
    res.json({message:"User created ",data:req.body});
});

//updaing a prev uploaded info
app.put("/user/:id",(req,res)=>{
   res.json(
   { message:`User updated: ${req.params.id}`,
    newData:req.body
   });

});



//deleting a exisiting user based on the id given in the parameters
app.delete("/user/:id", (req, res) => {
  res.send(`User ${req.params.id} deleted`);
});





app.listen(5000,()=>console.log("Server started"));//app.listen to start the server