import React from 'react';
import { AntdV6FormListDemo, AntdV5FormListDemo } from './components';

const App: React.FC = () => {
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginBottom: 24 }}>Form.List + useWatch 演示对比</h1>
      
      {/* Antd V6 版本演示 */}
      <AntdV6FormListDemo />
      
      {/* Antd V5 版本演示 */}
      <AntdV5FormListDemo />
    </div>
  );
};

export default App;
