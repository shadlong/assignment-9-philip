'use client';

import { Row, Col } from 'antd';

export default function GridBasic() {
  return (
    <div style={{ padding: '24px' }}>
      <h1 style={{ marginBottom: '24px', textAlign: 'center' }}>
        Ant Design Grid System Example
      </h1>
      
      <Row gutter={[16, 16]}>
        <Col span={6}>
          <div style={{
            padding: '16px',
            backgroundColor: '#f0f0f0',
            borderRadius: '8px',
            textAlign: 'center',
            minHeight: '200px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <h2>Menu</h2>
          </div>
        </Col>
        
        <Col span={12}>
          <div style={{
            padding: '16px',
            backgroundColor: '#e6f7ff',
            borderRadius: '8px',
            textAlign: 'center',
            minHeight: '200px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <h2>Content</h2>
          </div>
        </Col>
        
        <Col span={6}>
          <div style={{
            padding: '16px',
            backgroundColor: '#f6ffed',
            borderRadius: '8px',
            textAlign: 'center',
            minHeight: '200px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <h2>Sidebar</h2>
          </div>
        </Col>
      </Row>
    </div>
  );
}
