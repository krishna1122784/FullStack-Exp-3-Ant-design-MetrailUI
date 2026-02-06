import React from 'react';
import { Table, Tag, Typography } from 'antd';

const { Text } = Typography;

export default function DataTable() {
  const columns = [
    { 
      title: 'Member Name', 
      dataIndex: 'name', 
      key: 'name',
      render: (text) => <Text strong color="blue">{text}</Text>
    },
    { 
      title: 'Role', 
      dataIndex: 'role', 
      key: 'role',
      filters: [{ text: 'Dev', value: 'Dev' }, { text: 'Design', value: 'Design' }],
      onFilter: (value, record) => record.role.includes(value),
      render: (role) => <Tag color="geekblue">{role.toUpperCase()}</Tag>
    },
    { 
      title: 'Performance', 
      dataIndex: 'score', 
      key: 'score', 
      sorter: (a, b) => a.score - b.score,
      render: (score) => (
        <span style={{ color: score > 80 ? 'green' : 'orange', fontWeight: 'bold' }}>{score}%</span>
      )
    },
  ];

  const data = [
    { key: '1', name: 'Arjun Mehta', role: 'Dev', score: 95 },
    { key: '2', name: 'Sara Khan', role: 'Design', score: 88 },
    { key: '3', name: 'Vivek Singh', role: 'Dev', score: 72 },
  ];

  return (
    <div style={{ background: '#fff', padding: '15px', borderRadius: '12px' }}>
      <Table columns={columns} dataSource={data} pagination={{ pageSize: 3 }} />
    </div>
  );
}