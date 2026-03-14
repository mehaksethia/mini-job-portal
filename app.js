const express = require("express")
const bodyParser = require("body-parser")
const jobs = require("./data/jobs")

const app = express()

app.set("view engine", "ejs")
app.use(express.static("public"))
app.use(bodyParser.urlencoded({extended:true}))

// Homepage
app.get("/", (req,res)=>{
res.render("index",{jobs})
})

// Job details
app.get("/job/:id",(req,res)=>{

const job = jobs.find(j => j.id == req.params.id)

res.render("job",{job})

})

// Add job page
app.get("/add-job",(req,res)=>{
res.render("add")
})

// Save job
app.post("/add-job",(req,res)=>{

const newJob = {
id: jobs.length + 1,
title: req.body.title,
company: req.body.company,
location: req.body.location,
description: req.body.description
}

jobs.push(newJob)

res.redirect("/")
})

app.listen(3000,()=>{
console.log("Server running on http://localhost:3000")
})