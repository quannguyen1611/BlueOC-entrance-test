import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addPost, selectAddStatus } from './postsSlice';

const PostForm = () => {
  const dispatch = useDispatch();
  const addStatus = useSelector(selectAddStatus);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    await dispatch(addPost({ title: title.trim(), body: body.trim(), userId: 1 }));
    setTitle('');
    setBody('');
    setSuccessMsg('Post added!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div>
      <h2>New Post</h2>

      {successMsg && <p>{successMsg}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter a title"
            required
          />
        </div>

        <div>
          <label htmlFor="body">Body</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write something..."
            rows={4}
            required
          />
        </div>

        <button type="submit" disabled={addStatus === 'loading'}>
          {addStatus === 'loading' ? 'Posting...' : 'Add Post'}
        </button>
      </form>
    </div>
  );
};

export default PostForm;
