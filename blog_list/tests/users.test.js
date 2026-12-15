import supertest from 'supertest';
import assert from 'node:assert';
import { describe, test, after, beforeEach } from 'node:test';
import mongoose from 'mongoose';
import User from '../models/user.js';
import app from '../app.js';

const api = supertest(app);


const initialUsers = [
  {
    username: 'testuser1',
    name: 'Test User 1',
    passwordHash: 'hashedpassword1'
  },
  {
    username: 'testuser2',
    name: 'Test User 2',
    passwordHash: 'hashedpassword2'
  }
];


describe('User API tests', () => {
    beforeEach(async () => {
        await User.deleteMany({});
        for (const user of initialUsers) {
            const newUser = new User(user);
            await newUser.save();
        }
    })
    
    describe('Listing users', () => {
        
        test('should return all users', async () => {
            const response = await api.get('/api/users').expect(200);
            assert.strictEqual(response.body.length, initialUsers.length);
        });
    });


    describe('Creating users', () => {
        test('should create a new user', async () => {
            const newUser = {
                username: 'testuser3',
                name: 'Test User 3',
                password: 'hashedpassword3'
            };
            const response = await api.post('/api/users').send(newUser).expect(201);
            const users = await api.get('/api/users').expect(200);
            assert.strictEqual(users.body.length, initialUsers.length + 1);
        });

        test('should not create a user with an existing username', async () => {
            const newUser = {
                username: 'testuser1',
                name: 'Test User 1 Duplicate',
                password: 'hashedpasswordduplicate'
            };
            const response = await api.post('/api/users').send(newUser).expect(400);
        });
    });
});

after(async () => {
    await mongoose.connection.close();
});