import jwt from 'jsonwebtoken'
import Router from 'express';
import Blog from '../models/blog.js';
import User from '../models/user.js';

const blogRouter = Router()

blogRouter.get('/', async (request, response) => {
  const blogs = await Blog.find({}).populate('userId', { username: 1, name: 1 })
  response.json(blogs)
})

blogRouter.post('/', async (request, response) => {
  const decodedToken = jwt.verify(request.token, process.env.SECRET);
  if (!decodedToken) {
    return response.status(401).json({ error: 'Token missing or invalid' });
  }
  const user = request.user;


  if(!request.body.title || !request.body.url) {
    return response.status(400).json({ error: 'Title and URL are required' });
  }
  if(!user) {
    return response.status(400).json({ error: 'User not found' });
  }
  const blog = new Blog({ ...request.body, userId: user.id })

  const result = await blog.save()
  
  user.blogs = user.blogs.concat(blog.id);
  await user.save();

  response.status(201).json(result)
})

blogRouter.delete('/:id', async (request, response) => {
  if(!request.params.id) {
    return response.status(400).json({ error: 'ID is required' });
  }
  await Blog.findByIdAndDelete(request.params.id)
  response.status(204).end()
})

blogRouter.put('/:id', async (request, response) => {
  if(!request.params.id) {
    return response.status(400).json({ error: 'ID is required' });
  }
  if(!request.body.title || !request.body.url) {
    return response.status(400).json({ error: 'Title and URL are required' });
  }
  const updatedBlog = await Blog.findByIdAndUpdate(request.params.id, request.body, { new: true })
  response.json(updatedBlog)
})

export default blogRouter