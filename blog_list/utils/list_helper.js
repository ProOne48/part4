const dummy = () => {

    return 1;
}

const countLikes = (blogs) => {
    let likes = 0

    blogs.forEach(blog => {
        likes += blog.likes
    });
    

    return likes
}

const favouriteBlog = (blogs) => {
    let mostLikedIndex = 0
    let mostLikes = 0
    blogs.forEach((blog, index) => {
        if(blog.likes > mostLikes){
            
            mostLikedIndex = index 
            mostLikes = blog.likes
        }
    })
    const blogMostLiked = blogs[mostLikedIndex]

    return {
        title: blogMostLiked.title,
        author: blogMostLiked.author,
        likes: blogMostLiked.likes
    };

}

export { dummy, countLikes, favouriteBlog }