import React, { useState } from 'react';
import { Typography, Input, Button, Card, Tag, Progress, Space, message } from 'antd';
import { SendOutlined, SmileOutlined, FrownOutlined } from '@ant-design/icons';
import type { CommentRecord } from '../types/comment';
import { mockClassifyText } from '../data/mockComments';

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

interface AnalyzePageProps {
  onAddRecord: (record: CommentRecord) => void;
}

export const AnalyzePage: React.FC<AnalyzePageProps> = ({ onAddRecord }) => {
  const [text, setText] = useState('');
  const [result, setResult] = useState<CommentRecord | null>(null);

  const handleAnalyze = () => {
    if (!text.trim()) {
      message.warning('Введите текст комментария для анализа');
      return;
    }

    const prediction = mockClassifyText(text);
    const newRecord: CommentRecord = {
      id: Date.now().toString(),
      text: text.trim(),
      sentiment: prediction.sentiment,
      confidence: prediction.confidence,
      createdAt: new Date().toLocaleString('ru-RU').slice(0, 16),
    };

    setResult(newRecord);
    onAddRecord(newRecord);
    message.success('Комментарий классифицирован и сохранён в историю');
  };

  return (
    <div style={{ maxWidth: 720 }}>
      <Title level={3}>Анализ комментария</Title>
      <Paragraph type="secondary">
        Введите текст отзыва, чтобы определить его тональность (положительный или отрицательный).
      </Paragraph>

      <Space direction="vertical" style={{ width: '100%' }} size="middle">
        <TextArea
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Например: Отличное качество, рекомендую всем!"
        />

        <Space wrap>
          <Button type="primary" icon={<SendOutlined />} onClick={handleAnalyze}>
            Классифицировать
          </Button>
          <Button onClick={() => setText('Очень понравился сервис, быстрая доставка и вежливый персонал!')}>
            Пример (+)
          </Button>
          <Button onClick={() => setText('Ужасное качество, товар пришёл с браком, полное разочарование.')}>
            Пример (-)
          </Button>
        </Space>

        {result && (
          <Card title="Результат анализа" style={{ marginTop: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <div>
                <strong>Тональность: </strong>
                {result.sentiment === 'positive' ? (
                  <Tag icon={<SmileOutlined />} color="success">
                    Положительный
                  </Tag>
                ) : (
                  <Tag icon={<FrownOutlined />} color="error">
                    Отрицательный
                  </Tag>
                )}
              </div>
              <div>
                <strong>Уверенность модели:</strong>
                <Progress
                  percent={Math.round(result.confidence * 100)}
                  status={result.sentiment === 'positive' ? 'success' : 'exception'}
                />
              </div>
            </Space>
          </Card>
        )}
      </Space>
    </div>
  );
};