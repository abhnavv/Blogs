const express = require('express')
const blogController = require('../controller/blogController')

const router = express.Router()

router.get('/blogs', blogController.getBlogs)
router.post('/add', blogController.addBlogs)
router.put('/edit/:id', blogController.editBlog)
router.delete('/delete/:id', blogController.deleteBlog)

module.exports = router
