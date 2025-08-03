const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
     name :{
          type : String,
          required : [true, 'name is required!'],
          trim : true
     },
     email :{
          type : String,
          required : [true, 'email is required!'],
          unique : true,
          trim : true,
     },
     password :{
          type : String,
          required : function(){
               return !this.google;
          },
          trim : true
     },
     refreshtoken : String
},{timestamps : true}) 

const User = mongoose.model('User', userSchema);

module.exports = User ;