import Router from 'express';
import Blog from '../models/blog.js';

const blogRouter = Router()

blogRouter.get('/', (request, response) => {
  Blog
    .find({})
    .then(blogs => {
      response.json(blogs)
    })
})

blogRouter.post('/', (request, response) => {
  if(!request.body.title || !request.body.url) {
    return response.status(400).json({ error: 'Title and URL are required' });
  }
  const blog = new Blog(request.body)

  blog
    .save()
    .then(result => {
      response.status(201).json(result)
    })
})

blogRouter.delete('/:id', (request, response) => {
  if(!request.params.id) {
    return response.status(400).json({ error: 'ID is required' });
  }
  Blog
    .findByIdAndDelete(request.params.id)
    .then(() => {
      response.status(204).end()
    })
})

blogRouter.put('/:id', (request, response) => {
  if(!request.params.id) {
    return response.status(400).json({ error: 'ID is required' });
  }
  if(!request.body.title || !request.body.url) {
    return response.status(400).json({ error: 'Title and URL are required' });
  }
  Blog
    .findByIdAndUpdate(request.params.id, request.body, { new: true })
    .then(updatedBlog => {
      response.json(updatedBlog)
    })
})

export default blogRouter