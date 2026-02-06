import React from 'react';
import { Grid, Paper, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Total Visits', value: '24.5k', color: '#1976d2' },
  { label: 'New Orders', value: '150', color: '#2e7d32' },
  { label: 'Active Tasks', value: '12', color: '#ed6c02' },
  { label: 'Revenue', value: '$8,200', color: '#9c27b0' }
];

export default function Dashboard() {
  return (
    <Box sx={{ flexGrow: 1, my: 3 }}>
      <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 3, textAlign: 'center', borderRadius: '16px',
                  border: '1px solid rgba(255,255,255,0.3)',
                  background: 'rgba(255, 255, 255, 0.6)',
                  backdropFilter: 'blur(5px)',
                  transition: '0.3s',
                  '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }
                }}
              >
                <Typography variant="overline" sx={{ fontWeight: 'bold' }}>{stat.label}</Typography>
                <Typography variant="h4" sx={{ fontWeight: '80', color: stat.color }}>{stat.value}</Typography>
              </Paper>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}