//import express
const express = require('express');
//import middleware upload
const upload = require('../middlewares/upload');

//init express router
const router = express.Router();

//import verifyToken
const verifyToken = require('../middlewares/auth');
//import validators
const { validatePost } = require('../utils/validators/post');

//import register controller
const registerController = require('../controllers/RegisterController');

//import login controller
const loginController = require('../controllers/LoginController');

//import user controller
const userController = require('../controllers/UserController');

//import validate register and login
const { validateRegister, validateLogin } = require('../utils/validators/auth');

//import validate user
const { validateUser } = require('../utils/validators/user');

//define route for register
router.post('/register', validateRegister, registerController.register);

//define route for login
router.post('/login', validateLogin, loginController.login);

//define route for user
router.get('/admin/users', verifyToken, userController.findUsers);

//define route for user create
router.post(
  '/admin/users',
  verifyToken,
  validateUser,
  userController.createUser
);

//define route for user by id
router.get('/admin/users/:id', verifyToken, userController.findUserById);


//define route for user update
router.put('/admin/users/:id', verifyToken, validateUser, userController.updateUser);


//define route for user delete
router.delete('/admin/users/:id', verifyToken, userController.deleteUser);




//Post
const postController = require('../controllers/PostController');
//define route for posts
router.get('/posts', postController.findPosts);
//define route for post create
router.post('/posts', upload.single('image'), validatePost, postController.createPost);

//define route for post by id
router.get('/posts/:id', postController.findPostById);


//define route for post update
router.put('/posts/:id', upload.single('image'), validatePost, postController.updatePost);


//define route for post delete
router.delete('/posts/:id', postController.deletePost);
//export router
module.exports = router;
