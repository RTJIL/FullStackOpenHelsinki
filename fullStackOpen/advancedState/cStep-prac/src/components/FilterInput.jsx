import { useDispatch } from 'react-redux';
import { filterChange } from '../reducers/filterReducer';

const FilterInput = () => {
  const dispatcher = useDispatch();

  const handleChange = (e) => {
    e.preventDefault();
    dispatcher(filterChange(e.target.value)); // auto traspiling to type: ... , payload: ...
  };

  const style = {
    marginBottom: 10,
  };

  return (
    <div style={style}>
      filter <input onChange={handleChange} /> {/*  */}
    </div>
  );
};

export default FilterInput;
