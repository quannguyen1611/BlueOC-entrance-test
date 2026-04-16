import { useDispatch } from 'react-redux';
import { deletePost } from './postsSlice';

const PostCard = ({ post }) => {
  const dispatch = useDispatch();

  return (
    <article className="post-card">
      <span className="post-id">#{post.id}</span>
      <h3 className="post-title">{post.title}</h3>
      <p className="post-body">{post.body}</p>
      <button
        className="btn-delete"
        onClick={() => dispatch(deletePost(post.id))}
        aria-label="Delete post"
      >
        Delete
      </button>
    </article>
  );
};

export default PostCard;