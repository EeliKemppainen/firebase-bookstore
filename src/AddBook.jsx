import { useState } from 'react';

import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';

function AddBook(props) {
  const [open, setOpen] = useState(false);

  const [book, setBook] = useState({
    title: '',
    author: '',
    year: '',
    isbn: '',
    price: ''
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const inputChanged = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    props.addBook(book);

    setBook({
      title: '',
      author: '',
      year: '',
      isbn: '',
      price: ''
    });

    handleClose();
  };

  return (
    <>
      <Button variant="outlined" onClick={handleOpen}>
        Add book
      </Button>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>New book</DialogTitle>

        <DialogContent>
          <TextField name="title" label="Title" value={book.title} onChange={inputChanged} fullWidth margin="dense" />
          <TextField name="author" label="Author" value={book.author} onChange={inputChanged} fullWidth margin="dense" />
          <TextField name="year" label="Year" value={book.year} onChange={inputChanged} fullWidth margin="dense" />
          <TextField name="isbn" label="ISBN" value={book.isbn} onChange={inputChanged} fullWidth margin="dense" />
          <TextField name="price" label="Price" value={book.price} onChange={inputChanged} fullWidth margin="dense" />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default AddBook;
