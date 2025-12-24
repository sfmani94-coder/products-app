import { useState, useEffect } from 'react';
import { TextField, Box } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

export default function SearchBar({ onSearch }) {
  const [inputValue, setInputValue] = useState('');

  // Debounce effect: 500ms delay before triggering search
  useEffect(() => {
    // Set a timer that will execute after 500ms
    const debounceTimer = setTimeout(() => {
      onSearch(inputValue);
    }, 500);

    // Cleanup: clear the timer if the user types again before 500ms passes
    return () => clearTimeout(debounceTimer);
  }, [inputValue, onSearch]);

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <Box sx={{ mb: 3 }}>
      <TextField
        fullWidth
        placeholder="Search by product name..."
        variant="outlined"
        value={inputValue}
        onChange={handleChange}
        InputProps={{
          startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#f5f5f5',
          },
        }}
      />
    </Box>
  );
}
