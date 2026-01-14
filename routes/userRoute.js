const express = require('express');
const userController = require("../controllers/userController")
const authController = require("../controllers/authController");

const router= express.Router();

router.post('/adduser',userController.userAdd);
router.get('/getusers', userController.getAllUser);
router.get('/getuser/:id', userController.getUserById);

router.put('/updateuser/:id', userController.editUser);
router.delete('/userdelete/:id', userController.deleteUser);


// register 
router.post('/register',authController.register);
router.post('/login', authController.login);




module.exports= router;

