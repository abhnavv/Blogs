const blogs = require('../model/blogModel')

exports.getBlogs = async (req, res) => {
  try {
    const result = await blogs.find()
    return res.status(200).json({ result })
  } catch (err) {
    return res.status(500).json(err)
  }
}

exports.addBlogs = async (req, res) => {
  try {
    const { title, content } = req.body
    const result = await blogs.create({ title, content })
    return res.status(201).json({ result })
  } catch (err) {
    return res.status(500).json(err)
  }
}

exports.editBlog = async (req, res) => {
  try {
    const { id } = req.params
    const { title, content } = req.body
    const result = await blogs.findByIdAndUpdate(
      id,
      { title, content },
      { returnDocument: 'after' }
    )
    return res.status(200).json({ result })
  } catch (err) {
    return res.status(500).json(err)
  }
}

exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params
    const result = await blogs.findByIdAndDelete(id)
    return res.status(200).json({ result })
  } catch (err) {
    return res.status(500).json(err)
  }
}
