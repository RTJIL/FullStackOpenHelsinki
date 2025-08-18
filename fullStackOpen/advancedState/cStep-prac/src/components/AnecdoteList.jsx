import { useDispatch, useSelector } from 'react-redux';
import { vote as voteAction } from '../reducers/anecdoteReducer';
import { setNotification, clearNotification } from '../reducers/notificationReducer';

const AnecdoteList = () => {
  const anecdotes = useSelector(
    ({ jokes, filter }) => jokes.filter((joke) => joke.content.includes(filter)) //
  );
  const dispatch = useDispatch();

  const vote = (id, content) => {
    console.log('vote', id);
    dispatch(voteAction({ id }));
    
    dispatch(setNotification(`❎You voted ${content}`))
    setTimeout(() => {
      dispatch(clearNotification())
    }, 5 * 1000) // **
  };

  return (
    <>
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote.id, anecdote.content)}>vote</button>
          </div>
        </div>
      ))}
    </>
  );
};

export default AnecdoteList;
