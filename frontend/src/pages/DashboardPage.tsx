import React from 'react';
import { Row, Col, Card, Statistic, Button, List, Tag, Typography } from 'antd';
import {
  CommentOutlined,
  SmileOutlined,
  FrownOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import type { CommentRecord } from '../types/comment';

const { Title, Text } = Typography;

interface DashboardPageProps {
  records: CommentRecord[];
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ records }) => {
  const navigate = useNavigate();

  const total = records.length;
  const positiveCount = records.filter((r) => r.sentiment === 'positive').length;
  const negativeCount = total - positiveCount;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <Title level={3} style={{ margin: 0 }}>
          Сводка по классификации
        </Title>
        <Button type="primary" icon={<ArrowRightOutlined />} onClick={() => navigate('/analyze')}>
          Проверить новый отзыв
        </Button>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic title="Всего проверено" value={total} prefix={<CommentOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Положительных"
              value={positiveCount}
              valueStyle={{ color: '#3f8600' }}
              prefix={<SmileOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Отрицательных"
              value={negativeCount}
              valueStyle={{ color: '#cf1322' }}
              prefix={<FrownOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Card title="Последние проверенные комментарии">
        <List
          dataSource={records.slice(0, 5)}
          renderItem={(item) => (
            <List.Item
              extra={
                <Tag color={item.sentiment === 'positive' ? 'green' : 'red'}>
                  {item.sentiment === 'positive' ? 'Положительный' : 'Отрицательный'} (
                  {Math.round(item.confidence * 100)}%)
                </Tag>
              }
            >
              <List.Item.Meta
                title={item.text}
                description={<Text type="secondary">{item.createdAt}</Text>}
              />
            </List.Item>
          )}
        />
      </Card>
    </div>
  );
};