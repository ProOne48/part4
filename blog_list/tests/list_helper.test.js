import { test, describe } from 'node:test';
import assert from 'node:assert';
import { countLikes, favouriteBlog } from '../utils/list_helper.js';

describe('Total Likes', () => {
    const listWithOneBlog = [
        {
            _id: '5a422aa71b54a676234d17f8',
            title: 'Go To Statement Considered Harmful',
            author: 'Edsger W. Dijkstra',
            url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
            likes: 5,
            __v: 0

        }
    ]

    const listWithSeveralBlogs = [
        {
            _id: '5a422aa71b54a676234d17f8',
            title: 'Go To Statement Considered Harmful',
            author: 'Edsger W. Dijkstra',
            url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
            likes: 5,
            __v: 0

        },
        {
            _id: '47356sd736538gh341234562sw21234',
            title: 'Computer Science',
            author: 'Ada Lovelace',
            url: 'https://homepages.cwi.nl/~storm/teaching/reader/Biggerstaff94.pdf',
            likes: 10,
            __v: 0

        }
    ]

    const listWithNoBlogs = []

    test('of empty list is zero', () => {
        const result = countLikes(listWithNoBlogs)
        assert.strictEqual(result, 0)
    })

    test('when list has only one blog should be equal to the likes of that', () => {
        const result = countLikes(listWithOneBlog)
        assert.strictEqual(result, listWithOneBlog[0].likes)
    })

    test('of a bigger list is calculated right', () => {
        const result = countLikes(listWithSeveralBlogs)
        assert.strictEqual(result, 15)
    })
})

describe('Favourite Blog', () => {
    const blogsWithOneMostLiked = [
        {
            _id: '5a422aa71b54a676234d17f8',
            title: 'Go To Statement Considered Harmful',
            author: 'Edsger W. Dijkstra',
            url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
            likes: 5,
            __v: 0

        },
        {
            _id: '47356sd736538gh341234562sw21234',
            title: 'Computer Science',
            author: 'Ada Lovelace',
            url: 'https://homepages.cwi.nl/~storm/teaching/reader/Biggerstaff94.pdf',
            likes: 10,
            __v: 0

        }
    ]

    const blogsEquallyLiked = [
            {
            _id: '5a422aa71b54a676234d17f8',
            title: 'Go To Statement Considered Harmful',
            author: 'Edsger W. Dijkstra',
            url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
            likes: 10,
            __v: 0

        },
        {
            _id: '47356sd736538gh341234562sw21234',
            title: 'Computer Science',
            author: 'Ada Lovelace',
            url: 'https://homepages.cwi.nl/~storm/teaching/reader/Biggerstaff94.pdf',
            likes: 10,
            __v: 0

        }
    ]


    test('if there is one liked most that should be selected', () => {
        const result = favouriteBlog(blogsWithOneMostLiked)
        assert.deepStrictEqual(result, {
            title: 'Computer Science',
            author: 'Ada Lovelace',
            likes: 10
        })
    })

    test('if there are several blogs with the same likes the first will be picked', () => {
        const result = favouriteBlog(blogsEquallyLiked)
        assert.deepStrictEqual(result, {
            title: 'Go To Statement Considered Harmful',
            author: 'Edsger W. Dijkstra',
            likes: 10
        })
    })
    
})