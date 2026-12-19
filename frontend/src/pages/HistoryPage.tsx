import React, { useState } from 'react';
import { Table, Tag, Input, Select, Space, Button, Typography, Popconfirm } from 'antd';
import { DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { CommentRecord, Sentiment } from '../types/comment';

const { Title } = Typography;

interface HistoryPageProps {
  records: CommentRecord[];
  onDeleteRecord: (id: string) => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ records, onDeleteRecord }) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | Sentiment>('all');

  const filteredData = records.filter((item) => {
    const matchesText = item.text.toLowerCase().includes(search.toLowerCase());
    const matchesSentiment = filter === 'all' || item.sentiment === filter;
    return matchesText && matchesSentiment;
  });

  const columns: ColumnsType<CommentRecord> = [
    {
      title: 'Дата',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 150,
    },
    {
      title: 'Текст комментария',
      dataIndex: 'text',
      key: 'text',
    },
    {
      title: 'Тональность',
      dataIndex: 'sentiment',
      key: 'sentiment',
      width: 150,
      render: (sentiment: Sentiment) => (
        <Tag color={sentiment === 'positive' ? 'green' : 'red'}>
          {sentiment === 'positive' ? 'Положительный' : 'Отрицательный'}
        </Tag>
      ),
    },
    {
      title: 'Уверенность',
      dataIndex: 'confidence',
      key: 'confidence',
      width: 120,
      render: (val: number) => `${Math.round(val * 100)}%`,
    },
    {
      title: 'Действия',
      key: 'actions',
      width: 100,
      render: (_, record) => (
        <Popconfirm title="Удалить запись?" onConfirm={() => onDeleteRecord(record.id)}>
          <Button type="text" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      ),
    },
  ];

  return (
    <div>
      <Title level={3}>История запросов</Title>

      <Space style={{ marginBottom: 16 }} wrap>
        <Input
          placeholder="Поиск по тексту..."
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 260 }}
        />
        <Select
          value={filter}
          onChange={setFilter}
          style={{ width: 180 }}
          options={[
            { value: 'all', label: 'Все отзывы' },
            { value: 'positive', label: 'Положительные' },
            { value: 'negative', label: 'Отрицательные' },
          ]}
        />
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={filteredData}
        pagination={{ pageSize: 5 }}
        scroll={{ x: 600 }}
      />
    </div>
  );
};