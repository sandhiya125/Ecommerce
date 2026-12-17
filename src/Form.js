import React, { useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import './Form.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  dob: '',
  gender: '',
  password: '',
  confirmPassword: '',
};

export default function Form() {
  const [form, setForm] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    if (status.message) setStatus({ type: '', message: '' });
  };

  const validate = () => {
    const errors = {};

    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Enter at least 2 characters.';
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }

    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      errors.phone = 'Enter a valid 10-digit mobile number.';
    }

    if (!form.dob) {
      errors.dob = 'Select your date of birth.';
    }

    if (!form.gender) {
      errors.gender = 'Select a gender option.';
    }

    if (form.password.length < 8) {
      errors.password = 'Use at least 8 characters.';
    }

    if (form.confirmPassword !== form.password) {
      errors.confirmPassword = 'Passwords do not match.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus({
          type: 'error',
          message: data.message || 'Registration failed.',
        });
        return;
      }

      setStatus({
        type: 'success',
        message: `Welcome, ${data.user.fullName}! Your account is ready.`,
      });
      setForm(initialForm);
    } catch {
      setStatus({
        type: 'error',
        message: 'Could not reach the server. Check that Express is running.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="main" className="register-page">
      <Paper elevation={0} className="register-card">
        <Box className="register-header">
          <Avatar>
            <PersonAddAlt1RoundedIcon />
          </Avatar>
          <Typography variant="h5" component="h1" fontWeight={700}>
            Create an account
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Fill in all 7 details below to get started.
          </Typography>
        </Box>

        {status.message && (
          <Alert severity={status.type}>{status.message}</Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          className="register-form"
        >
          <TextField
            label="Full name"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            error={Boolean(fieldErrors.fullName)}
            helperText={fieldErrors.fullName}
            autoComplete="name"
            fullWidth
            required
          />

          <TextField
            label="Email address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={Boolean(fieldErrors.email)}
            helperText={fieldErrors.email}
            autoComplete="email"
            fullWidth
            required
          />

          <TextField
            label="Phone number"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            error={Boolean(fieldErrors.phone)}
            helperText={fieldErrors.phone || '10-digit mobile number'}
            autoComplete="tel"
            slotProps={{ htmlInput: { maxLength: 10 } }}
            fullWidth
            required
          />

          <Box className="form-row">
            <TextField
              label="Date of birth"
              name="dob"
              type="date"
              value={form.dob}
              onChange={handleChange}
              error={Boolean(fieldErrors.dob)}
              helperText={fieldErrors.dob}
              slotProps={{ inputLabel: { shrink: true } }}
              fullWidth
              required
            />

            <TextField
              select
              label="Gender"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              error={Boolean(fieldErrors.gender)}
              helperText={fieldErrors.gender}
              fullWidth
              required
            >
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
              <MenuItem value="prefer_not_to_say">Prefer not to say</MenuItem>
            </TextField>
          </Box>

          <TextField
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={form.password}
            onChange={handleChange}
            error={Boolean(fieldErrors.password)}
            helperText={fieldErrors.password || 'Minimum 8 characters'}
            autoComplete="new-password"
            fullWidth
            required
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="Toggle password visibility"
                      onClick={() => setShowPassword((prev) => !prev)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <TextField
            label="Confirm password"
            name="confirmPassword"
            type={showConfirm ? 'text' : 'password'}
            value={form.confirmPassword}
            onChange={handleChange}
            error={Boolean(fieldErrors.confirmPassword)}
            helperText={fieldErrors.confirmPassword}
            autoComplete="new-password"
            fullWidth
            required
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="Toggle confirm password visibility"
                      onClick={() => setShowConfirm((prev) => !prev)}
                      edge="end"
                    >
                      {showConfirm ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            fullWidth
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              'Create account'
            )}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
