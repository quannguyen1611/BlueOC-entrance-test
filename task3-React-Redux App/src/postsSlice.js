import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export const fetchPosts = createAsyncThunk('posts/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get(API_URL);
    return data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const addPost = createAsyncThunk('posts/add', async (postData, { rejectWithValue }) => {
  try {
    const { data } = await axios.post(API_URL, postData);
    return data;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const deletePost = createAsyncThunk('posts/delete', async (id, { rejectWithValue }) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    addStatus: 'idle',
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });

    builder
      .addCase(addPost.pending, (state) => {
        state.addStatus = 'loading';
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.addStatus = 'succeeded';
        state.items.unshift(action.payload);
      })
      .addCase(addPost.rejected, (state, action) => {
        state.addStatus = 'failed';
        state.error = action.payload;
      });

    builder.addCase(deletePost.fulfilled, (state, action) => {
      state.items = state.items.filter((p) => p.id !== action.payload);
    });
  },
});

export default postsSlice.reducer;

export const selectAllPosts = (state) => state.posts.items;
export const selectPostsStatus = (state) => state.posts.status;
export const selectAddStatus = (state) => state.posts.addStatus;
export const selectPostsError = (state) => state.posts.error;