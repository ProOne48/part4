import mongoose from "mongoose"

const blogSchema = new mongoose.Schema({
  title: String,
  author: String,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  url: String,
  likes: Number
})

blogSchema.set('toJSON', {
    transform: (document, returnedObject) => {
  if (returnedObject._id !== undefined) {
    returnedObject.id = returnedObject._id.toString();
  }

  if (document.isSelected('likes') && returnedObject.likes === undefined) {
    returnedObject.likes = 0;
  }

  delete returnedObject._id;
  delete returnedObject.__v;
}
})

const Blog = mongoose.model('Blog', blogSchema)


export default Blog