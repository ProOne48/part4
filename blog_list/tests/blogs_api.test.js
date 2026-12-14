import supertest from 'supertest';
import { describe, test, after, beforeEach } from 'node:test';
import mongoose from 'mongoose';
import Blog from '../models/blog.js';
import app from '../app.js';

const api = supertest(app);

const initialBlogs = [
    {
        title: 'First blog',
        author: 'Author One',
        url: 'http://example.com/1',
        likes: 5
    },
    {
        title: 'Second blog',
        author: 'Author Two',
        url: 'http://example.com/2',
        likes: 3
    }
];

beforeEach(async () => {
    await Blog.deleteMany({});
    await Blog.insertMany(initialBlogs);
});

describe('Blog API tests', () => {

    test('blogs are returned as json', async () => {
        await api
            .get('/api/blogs')
            .expect(200)
            .expect('Content-Type', /application\/json/);
    });

    test('The blogs have an id property', async () => {
        const response = await api.get('/api/blogs');
        response.body.forEach(blog => {
            if (!blog.id) throw new Error('Blog does not have an id property');
        });
    });

    test('POST create blogs properly', async () => {
        const newBlog = {
            title: 'New blog',
            author: 'Author Three',
            url: 'http://example.com/3',
            likes: 7
        };

        await api
            .post('/api/blogs')
            .send(newBlog)
            .expect(201)
            .expect('Content-Type', /application\/json/);

        const response = await api.get('/api/blogs');
        const titles = response.body.map(blog => blog.title);
        if (!titles.includes(newBlog.title)) throw new Error('Blog was not created properly');
    });

    test('POST without likes defaults to 0', async () => {
        const newBlog = {
            title: 'Blog without likes',
            author: 'Author Four',
            url: 'http://example.com/4'
        };

        const response = await api
            .post('/api/blogs')
            .send(newBlog)
            .expect(201)
            .expect('Content-Type', /application\/json/);

        if (response.body.likes !== 0) throw new Error('Blog likes did not default to 0');
    });

    test('POST without required data returns 400', async () => {
        const newBlog = {
            author: 'Author Five',
            likes: 2
        };

        await api
            .post('/api/blogs')
            .send(newBlog)
            .expect(400);
    });

    test('DELETE a blog by id', async () => {
        const response = await api.get('/api/blogs');
        const blogToDelete = response.body[0];

        await api
            .delete(`/api/blogs/${blogToDelete.id}`)
            .expect(204);

        const afterDeleteResponse = await api.get('/api/blogs');
        const titles = afterDeleteResponse.body.map(blog => blog.title);
        if (titles.includes(blogToDelete.title)) throw new Error('Blog was not deleted properly');
    });
    
    test('PUT update a blog by id', async () => {
        const response = await api.get('/api/blogs');
        const blogToUpdate = response.body[0];
        const updatedData = {
            title: 'Updated Title',
            author: blogToUpdate.author,
            url: blogToUpdate.url,
            likes: blogToUpdate.likes + 1
        };

        const updateResponse = await api
            .put(`/api/blogs/${blogToUpdate.id}`)
            .send(updatedData)
            .expect(200)
            .expect('Content-Type', /application\/json/);

        if (updateResponse.body.title !== updatedData.title) throw new Error('Blog was not updated properly');
    });
});
after(async () => {
    await mongoose.connection.close();
});