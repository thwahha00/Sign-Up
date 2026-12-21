const express = require('express');
const router = express.Router();
const path = require('path');
const userHelper =require('../helpers/helper-signup')

router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'home.html'));
});

router.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'signup.html'));
});
router.post('/signup',(req,res)=>{
    userHelper.doSignup(req.body).then((response)=>{
      console.log(response);
      res.redirect('/')
      
    })
})




router.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'signup.html'));
});

module.exports = router;

router.post('/login',(req,res)=>{
  res.redirect('/signup')
})