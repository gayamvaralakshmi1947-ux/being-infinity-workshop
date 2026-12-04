const express=require("express");
const app=express();
const port=process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("frontend"));
var users=[{
    "id":1,
    "name":"John Doe",
    "gender":"Male",
    "image":"john.png"
},
{
    "id":2,
    "name":"Jane Doe",
    "gender":"Female",
    "image":"jane.png"
}
]
var nextId=3;
function findIndex(Id){
    for(var i=0;i<users.length;i++){
        if(users[i].id === Id){
            return i;
        }
    }
    return -1;
}
app.get("/api/users",function(req,res){
    return res.status(200).json(users);
})
app.get("/api/users/randomuser",function(req,res){
    if(users.length===0){
        return res.status(404).json({"message":"No users available"});
    }
    var randomIndex=Math.floor(Math.random()*users.length);
    return res.json(users[randomIndex]);
    
})
app.get("/api/users/:id",function(req,res){
    var Id=parseInt(req.params.id);
    var index=findIndex(Id);
    if(index===-1){
        return res.status(404).json({"message":"User not found with Id: "+Id});
    }
    return res.json(users[index]);
});

app.post("/api/users",function(req,res){
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({"message":"Name and Gender are mandotary to create a new user"});
    }

var newUser={
    "id":nextId++,
    "name":req.body.name,
    "gender":req.body.gender,
    "image":req.body.image
}
users.push(newUser);
return res.status(201).json({"message":"new user is created",
    "createdUser":newUser
})
})
app.patch("/api/users/:id",function(req,res){
    var Id=Number(req.params.id);
    var index=findIndex(Id);
    if(index===-1){
        return res.status(404).json({"message":"User not found with Id: "+Id});
    }
    if(req.body.name)
        users[index].name=req.body.name;
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    if(req.body.image)
        users[index].image=req.body.image;
    // Update the user object with the new values
    return res.json({"message":"User details Updated successfully",
   
        "updatedUser":users[index]
    })
})
app.delete("/api/users/:id",function(req,res){
    var Id=Number(req.params.id);
    var index=findIndex(Id);
    if(index===-1){
        return res.status(404).json({"message":"User not found with Id: "+Id});
    }
    users.splice(index,1);
    return res.json({"message":"User deleted successfully"});
})
app.listen(port,function(){
    console.log("Server is running on : http://localhost:"+port);
})