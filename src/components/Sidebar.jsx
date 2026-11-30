import { Layout, Menu, Tag, Space } from 'antd';
import { DatabaseOutlined, BarChartOutlined } from '@ant-design/icons';

const { Sider } = Layout;

function Sidebar({ selectedKey, onSelectMenu, t }) {
    const sideMenuItems = [
        {
            type: 'group',
            label: (
                <span>
                    <DatabaseOutlined style={{ marginRight: '8px' }} />
                    {t.menuMasterData}
                </span>
            ),
            children: [
                { key: 'site-list', label: t.menuWebsiteList, style: { paddingLeft: '50px' } }
            ]
        },
        {
            type: 'group',
            label: (
                <span>
                    <BarChartOutlined style={{ marginRight: '8px' }} />
                    {t.menuReports}
                </span>
            ),
            children: [
                { key: 'visit-report', label: t.menuVisitReport, style: { paddingLeft: '50px' } }
            ]
        },
    ];

    return (
        <Sider
            width={260}
            style={{
                background: '#fff',
                borderRight: '1px solid #f0f0f0',
                height: '100vh',
                position: 'sticky',
                top: 0,
                overflow: 'auto',
            }}
        >

            <div style={{ height: '60px', padding: '0 20px', display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #f0f0f0' }}>
                <span style={{ fontWeight: '600', fontSize: '16px', color: '#1f1f1f' }}>{t.appName}</span>
                <Tag style={{ marginLeft: 'auto', borderRadius: '10px' }}>v1.0</Tag>
            </div>

            <Menu
                mode="inline"
                selectedKeys={[selectedKey]}
                items={sideMenuItems}
                onClick={(e) => onSelectMenu(e.key)}
                style={{ borderRight: 'none', padding: '8px' }}
            />
        </Sider>
    );
}

export default Sidebar;
