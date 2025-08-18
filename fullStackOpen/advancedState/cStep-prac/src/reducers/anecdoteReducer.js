import { createSlice, current } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { baseUrl } from '../services/anecdotes';
import axios from 'axios';

export const getId = () => (100000 * Math.random()).toFixed(0);

export const fetchAnecdotes = createAsyncThunk(
  'anecdotes/fetchAll', // action type
  async () => {
    const response = await axios.get(baseUrl);
    console.log(response.data);
    return response.data; // this becomes the payload
  }
);

export const createAnecdote = createAsyncThunk(
  'anecdotes/create',
  async (content) => {
    const object = { content, votes: 0 };
    const response = await axios.post(baseUrl, object);
    return response.data;
  }
);

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {
    vote: (state, action) => {
      const id = action.payload.id;
      const jokeToVote = state.find((j) => j.id === id);
      const jokeVoted = {
        ...jokeToVote,
        votes: jokeToVote.votes + 1,
      }; //

      console.log(current(state));

      return state
        .map((j) => (j.id !== id ? j : jokeVoted))
        .sort((a, b) => b.votes - a.votes);
    },

    /* createJoke: (state, action) => {
      const content = action.payload;
      state.push(content); //
    }, */

    appendJoke: (state, action) => state.push(action.payload),

    setJokes: (state, action) => action.payload,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnecdotes.fulfilled, (state, action) => {
        console.log(action.payload);
        state.anecdotes = action.payload;
      })
      .addCase(createAnecdote.fulfilled, (state, action) => {
        state.push(action.payload);
      });
  },
});

export const { createJoke, vote, appendJoke, setJokes } = anecdoteSlice.actions; //

export default anecdoteSlice.reducer; //

/* export const createJoke = (content) => ({
  //action creator
  type: 'NEW_JOKE',
  payload: {
    content,
    id: getId(),
    votes: 0,
  },
}); */

/* const anecdoteReducer = (state = initialState, action) => {
  // state withi initial state
  //
  console.log('state now: ', state);
  console.log('action', action);

  switch (action.type) {
    case 'VOTE': {
      const id = action.payload.id;
      const jokeToVote = state.find((j) => j.id === id);
      const jokeVoted = {
        ...jokeToVote,
        votes: jokeToVote.votes + 1,
      }; //
      return state
        .map((j) => (j.id !== id ? j : jokeVoted))
        .sort((a, b) => b.votes - a.votes);
    }
    case 'NEW_JOKE':
      return [...state, action.payload]; //
    default:
      return state;
  }
};

export default anecdoteReducer; */
