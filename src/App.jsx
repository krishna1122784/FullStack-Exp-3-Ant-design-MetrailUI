import React from 'react';
import Dashboard from './components/Dashboard';
import DataTable from './components/DataTable';
import CustomButton from './components/CustomButton';
import { Divider, Typography, ConfigProvider } from 'antd';
import { motion } from 'framer-motion';

const { Title } = Typography;

function App() {
  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#6e8efb' } }}>
      <div style={{ 
        minHeight: '100vh', 
        padding: '50px 20px', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', // Vibrant Gradient
        fontFamily: "'Poppins', sans-serif"
      }}>
        <motion.div 
          initial={{ opacity: 0, y: -50 }} 
          animate={{ opacity: 1, y: 0 }}
          style={{
            maxWidth: '1000px',
            margin: '0 auto',
            background: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(15px)',
            borderRadius: '30px',
            padding: '40px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
            border: '1px solid rgba(255,255,255,0.4)'
          }}
        >
          <Title level={1} style={{ textAlign: 'center', margin: 0, color: '#4a148c' }}>
            Interactive UI Lab
          </Title>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '40px' }}>
            Material UI • Ant Design • Styled Components
          </p>

          <Divider>📊 EASY: Responsive Analytics</Divider>
          <Dashboard />

          <Divider>📑 MEDIUM: Smart Data Table</Divider>
          <DataTable />

          <Divider>✨ HARD: Animated Components</Divider>
          <div style={{ textAlign: 'center' }}>
            <CustomButton primary onClick={() => alert('Experiment Success!')}>
              Activate System
            </CustomButton>
            <CustomButton onClick={() => window.location.reload()}>
              Reset View
            </CustomButton>
          </div>
        </motion.div>
      </div>
    </ConfigProvider>
  );
}

export default App;