import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Box, Button, Stack, TextField, Typography } from '@mui/material';

const MongoData = () => {
  const [formData, setFormData] = useState({
    stud_id: '',
    name: '',
    email: '',
    pass: '',
    status: '',
  });
  const [form, setForm] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:5000/add')
      .then((res) => {
        setForm(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => console.log(err));
  }, []);
sessionStorage.setTem("name","sandy")
  const checkLogin = () => {
    if (form.length === 0) {
      console.log('No records loaded yet');
      return;
    }

    const matchedUser = form.find(
      (item) =>
        item?.email === formData.email &&
        String(item?.pass) === String(formData.pass)
    );

    if (matchedUser) {
      console.log('success');
    } else {
      console.log('error pass');
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const addItem = () => {
    axios
      .post('http://localhost:5000/add', formData)
      .then((res) => {
        setForm((prev) => [...prev, res.data]);
        console.log('Item added');
      })
      .catch((err) => console.log(err));
  };

  return (
    <Box sx={{ maxWidth: 360, mx: 'auto', mt: 4 }}>
      <Stack spacing={2}>
        <Typography variant="h6" textAlign="center">
          Student Form
        </Typography>
        <TextField
          label="ID"
          name="stud_id"
          type="number"
          value={formData.stud_id}
          onChange={handleChange}
        />
        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
        />
        <TextField
          label="Password"
          name="pass"
          type="password"
          value={formData.pass}
          onChange={handleChange}
        />
        <TextField
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
        />
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button variant="contained" onClick={checkLogin}>
            Login
          </Button>
          <Button variant="outlined" onClick={addItem}>
            Post
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default MongoData;
