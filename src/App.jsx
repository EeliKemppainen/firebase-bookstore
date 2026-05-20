import { useState, useEffect } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

import AddBook from './AddBook';
import './App.css';

import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';

ModuleRegistry.registerModules([AllCommunityModule]);

function App() {
  const [books, setBooks] = useState([]);

  const [colDefs] = useState([
    { field: 'title', sortable: true, filter: true },
    { field: 'author', sortable: true, filter: true },
    { field: 'year', sortable: true, filter: true },
    { field: 'isbn', sortable: true, filter: true },
    { field: 'price', sortable: true, filter: true },
    {
      headerName: 'Delete',
      field: 'id',
      width: 100,
      cellRenderer: (params) => (
        <IconButton
          onClick={() => deleteBook(params.value)}
          color="error"
          size="small"
        >
          <DeleteIcon />
        </IconButton>
      )
    }
  ]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = () => {
    fetch('https://bookstore-f2660-default-rtdb.europe-west1.firebasedatabase.app/books.json')
      .then(res => res.json())
      .then(data => addKeys(data))
      .catch(err => console.error(err));
  };

  const addKeys = (data) => {
    if (!data) {
      setBooks([]);
      return;
    }

    const keys = Object.keys(data);

    const formatted = Object.values(data).map((item, index) => ({
      ...item,
      id: keys[index]
    }));

    setBooks(formatted);
  };

  const addBook = (newBook) => {
    fetch('https://bookstore-f2660-default-rtdb.europe-west1.firebasedatabase.app/books.json'), {
      method: 'POST',
      body: JSON.stringify(newBook)
    }
      .then(() => fetchBooks())
      .catch(err => console.error(err));
  };

const deleteBook = (id) => {
  fetch(`https://bookstore-f2660-default-rtdb.europe-west1.firebasedatabase.app/books/${id}.json`, {
    method: 'DELETE'
  })
    .then(() => fetchBooks())
    .catch(err => console.error(err));
};

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h5">
            Bookstore
          </Typography>
        </Toolbar>
      </AppBar>

      <AddBook addBook={addBook} />

      <div className="ag-theme-quartz" style={{ height: 500, width: 900 }}>
        <AgGridReact
          rowData={books}
          columnDefs={colDefs}
        />
      </div>
    </>
  );
}

export default App;
