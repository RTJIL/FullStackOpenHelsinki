import AnecdoteForm from './components/AnecdoteForm';
import AnecdoteList from './components/AnecdoteList';
import FilterInput from './components/FilterInput';
import Notification from './components/Notification';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchAnecdotes } from './reducers/anecdoteReducer';
const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchAnecdotes); // **
  }, []);

  return (
    <div>
      <Notification />
      <h2>Anecdotes</h2>
      <FilterInput />
      <AnecdoteList />
      <AnecdoteForm />
    </div>
  );
};

export default App;
