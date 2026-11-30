import { useState, useEffect, useMemo } from 'react';
import { Table, Typography, Card, Row, Col, Select, DatePicker, Tag, Space, Statistic } from 'antd';
import { DesktopOutlined, MobileOutlined, TabletOutlined, EyeOutlined, GlobalOutlined } from '@ant-design/icons';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

const { Title } = Typography;
const { RangePicker } = DatePicker;

function VisitsReportPage({ t }) {
    const [visits, setVisits] = useState([]);
    const [websites, setWebsites] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedWebId, setSelectedWebId] = useState('ALL');
    const [dateRange, setDateRange] = useState(null);

    useEffect(() => {
        const q = query(collection(db, 'page_visits'), orderBy('visitedAt', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const list = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
                visitedDate: doc.data().visitedAt?.toDate() || new Date(),
            }));
            setVisits(list);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const unsubscribe = onSnapshot(collection(db, 'websites'), (snapshot) => {
            const webList = snapshot.docs.map((doc) => ({
                id: doc.id,
                website: doc.data().website,
            }));
            setWebsites(webList);
        });
        return () => unsubscribe();
    }, []);

    const filteredVisits = useMemo(() => {
        return visits.filter((item) => {
            if (selectedWebId !== 'ALL' && item.websiteId !== selectedWebId) {
                return false;
            }

            if (dateRange && dateRange[0] && dateRange[1]) {
                const start = dateRange[0].startOf('day').toDate();
                const end = dateRange[1].endOf('day').toDate();
                if (item.visitedDate < start || item.visitedDate > end) {
                    return false;
                }
            }

            return true;
        }, [visits, selectedWebId, dateRange]);
    });

    const renderDeviceTag = (device) => {
        if (device === 'Mobile') return <Tag icon={<MobileOutlined />} color="green">{t.titleMobile}</Tag>;
        if (device === 'Tablet') return <Tag icon={<TabletOutlined />} color="orange">{t.titleTabet}</Tag>;
        return <Tag icon={<DesktopOutlined />} color="blue">{t.titleDesktop}</Tag>;
    };

    const columns = [
        {
            title: t.colVisitedDate,
            dataIndex: 'visitedDate',
            key: 'visitedDate',
            width: 180,
            render: (date) =>
                date.toLocaleString('th-TH', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                }),
        },
        {
            title: t.colVisitedWebsite,
            dataIndex: 'website',
            key: 'website',
            render: (text, record) => (
                <div>
                    <strong>{text}</strong>
                    <div style={{ fontSize: '12px', color: '#8c8c8c' }}>{record.websiteId}</div>
                </div>
            ),
        },
        {
            title: t.colVisitedDomain,
            dataIndex: 'domain',
            key: 'domain',
        },
        {
            title: t.colIPAddress,
            dataIndex: 'ipAddress',
            key: 'ipAddress',
            render: (ip) => <code>{ip}</code>,
        },
        {
            title: t.colDevice,
            dataIndex: 'device',
            key: 'device',
            render: (device) => renderDeviceTag(device),
        },
        {
            title: t.colBrowser,
            dataIndex: 'browser',
            key: 'browser',
        },
    ];

    return (
        <div>
            <Title level={3} style={{ marginBottom: '16px' }}>
                {t.menuReport}
            </Title>
            <Row gutter={16} style={{ marginBottom: '16px' }}>
                <Col xs={24} sm={12}>
                    <Card>
                        <Statistic
                            title={t.filteredVisits}
                            value={filteredVisits.length}
                            prefix={<EyeOutlined />}
                            suffix={t.suffixVisits}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12}>
                    <Card>
                        <Statistic
                            title={t.totalWebsites}
                            value={websites.length}
                            prefix={<GlobalOutlined />}
                            suffix={t.suffixWebsites}
                        />
                    </Card>
                </Col>
            </Row>

            <Card style={{ marginBottom: '16px' }}>
                <Space wrap size="middle">
                    <div>
                        <span style={{ marginRight: '8px', fontWeight: 500 }}>{t.selectingWebsite}</span>
                        <Select
                            value={selectedWebId}
                            onChange={setSelectedWebId}
                            style={{ width: 240 }}
                            options={[
                                { value: 'ALL', label: t.showAllWebsites },
                                ...websites.map((w) => ({
                                    value: w.id,
                                    label: `${w.website}`,
                                })),
                            ]}
                        />
                    </div>

                    <div>
                        <span style={{ marginRight: '8px', fontWeight: 500 }}>{t.dateRange}</span>
                        <RangePicker
                            onChange={(dates) => setDateRange(dates)}
                            format="DD/MM/YYYY"
                            placeholder={[t.startDate, t.endDate]}
                        />
                    </div>
                </Space>
            </Card>

            <Table
                columns={columns}
                dataSource={filteredVisits}
                rowKey="id"
                loading={loading}
                pagination={{ pageSize: 10, showSizeChanger: true }}
                rowClassName={(_, index) => (index % 2 === 0 ? 'table-row-odd' : 'table-row-even')}
            />
        </div>
    );
}

export default VisitsReportPage;