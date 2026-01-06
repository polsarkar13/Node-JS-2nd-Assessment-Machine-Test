require ("dotenv").config();
const express = require ("express");
const app = express();
const path = require("path");
const session = require('express-session');
const flash = require('connect-flash');



// plugin
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// database
const Databaseconnection = require('./app/config/Db')
Databaseconnection()

// session and flash
app.use(session({
  secret: 'product-management-secret',
  resave: false,
  saveUninitialized: true
}));
app.use(flash());

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// (EJS) 
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));



// STATIC FILES 
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// Adminrouters
const AdminRouter = require ("./app/router/adminRouter")
app.use(AdminRouter)

// Customerrouters
const CustomerRouter = require("./app/router/customerRouter")
app.use(CustomerRouter)




const port = process.env.PORT || 9099;

app.listen(port , ()=>{
    console.log(`Server Running at ${port}`)
})