import { useDispatch } from 'react-redux';
import { useRef } from 'react';
import {
  setNotification,
  clearNotification,
} from '../reducers/notificationReducer';
// import anecdoteService from '../services/anecdotes';
import { createAnecdote } from '../reducers/anecdoteReducer';

const AnecdoteForm = () => {
  const dispatch = useDispatch();
  const inputRef = useRef();

  let timeoutId;

  const newAnectode = async (e) => {
    e.preventDefault();

    const content = inputRef.current.value;
    inputRef.current.value = '';

    const newAnecdote = dispatch(createAnecdote); //
    dispatch(createAnecdote(newAnecdote)); //

    dispatch(setNotification(`✍️You've wrote -> ${content}`));

    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      dispatch(clearNotification());
      timeoutId = null;
    }, 5 * 1000);
  };

  return (
    <>
      <h2>create new</h2>
      <form onSubmit={newAnectode}>
        <div>
          <input name="anecdote" ref={inputRef} />
        </div>
        <button>create</button>
      </form>
    </>
  );
};

export default AnecdoteForm;
