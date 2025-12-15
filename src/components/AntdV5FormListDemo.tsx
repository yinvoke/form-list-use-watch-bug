import React from 'react';
import { Form, Input, Button, Space } from 'antd-v5';

const AntdV5FormListDemo: React.FC = () => {
  const [form] = Form.useForm();
  const names = Form.useWatch('names', form);
  
  console.log('[Antd V5] names:', names);

  return (
    <div style={{ padding: 24, border: '2px solid #52c41a', borderRadius: 8, marginBottom: 24 }}>
      <h2 style={{ color: '#52c41a' }}>Antd V5 - useWatch + Form.List</h2>
      
      <Form
        form={form}
        style={{ maxWidth: 600 }}
      >
        <Form.List name="names">
          {(fields, { add, remove }) => {
            return (
              <>
                {fields.map((field, index) => (
                  <Form.Item
                    key={field.key}
                    label={`用户 ${index + 1}`}
                    required
                  >
                    <Space>
                      <Form.Item
                        {...field}
                        noStyle
                      >
                        <Input placeholder="用户名" style={{ width: 200 }} />
                      </Form.Item>
                      <Button type="link" danger onClick={() => remove(index)}>
                        删除
                      </Button>
                    </Space>
                  </Form.Item>
                ))}
                
                <Form.Item>
                  <Space>
                    <Button type="dashed" onClick={() => add()}>
                      + 添加用户
                    </Button>
                    <Button onClick={() => remove(1)}>
                      删除索引 1
                    </Button>
                  </Space>
                </Form.Item>
              </>
            );
          }}
        </Form.List>
      </Form>
    </div>
  );
};

export default AntdV5FormListDemo;

