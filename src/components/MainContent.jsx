import { Layout, Input, Typography } from 'antd';
//import { SearchOutlined, BellOutlined } from '@ant-design/icons';

import WebsiteList from './WebsiteList';
import VisitsReportPage from './VisitsReportPage';

const { Header, Content } = Layout;
const { Title, Paragraph } = Typography;

function MainContent({ selectedKey, t }) {
    return (
        <Layout style={{ background: '#fff' }}>
            <Header
                style={{
                    height: '60px',
                    padding: '0 32px',
                    background: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(8px)',
                    borderBottom: '1px solid #f0f0f0',
                    position: 'sticky',
                    top: 0,
                    zIndex: 99,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: '16px',
                }}
            >
            </Header>

            <div style={{ display: 'flex', maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '32px 40px' }}>
                <Content style={{ flex: 1, paddingRight: '40px' }}>
                    {selectedKey === 'site-list' && <WebsiteList t={t} />}
                    {selectedKey === 'visit-report' && <VisitsReportPage t={t} />}
                </Content>
            </div>
        </Layout>
    );
}

export default MainContent;
