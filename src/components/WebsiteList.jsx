import { useState, useEffect } from 'react';
import { Table, Typography, Button, Space, Tag, Popconfirm, App } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined, CodeOutlined } from '@ant-design/icons';
//import { mockSitesData } from '../data/mockSites';
import WebsiteModal from './WebsiteModal';
import ScriptModal from './ScriptModal';
import { generateWebId, parseCommaSeparated, formatFullUrl } from '../utils/helpers';

import { db } from '../firebase';
import {
    collection,
    setDoc,
    updateDoc,
    onSnapshot,
    deleteDoc,
    doc,
    query,
    orderBy,
    where,
    limit,
    getDocs,
} from 'firebase/firestore';


const { Title } = Typography;

function WebsiteList({ t }) {
    const { message } = App.useApp();

    const [websites, setWebsites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingWebsite, setEditingWebsite] = useState(null);
    const [scriptWebsite, setScriptWebsite] = useState(null);

    useEffect(() => {
        const q = query(collection(db, 'websites'), orderBy('createdAt', 'desc'));
        const unsubscribe = onSnapshot(
            q,
            (snapshot) => {
                const websiteList = snapshot.docs.map((docItem) => ({
                    id: docItem.id,
                    ...docItem.data(),
                }));

                setWebsites(websiteList);
                setLoading(false);
            },
            (error) => {
                //console.error(error);
                message.error(t.msgLoadError);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const handleOpenAdd = () => {
        setEditingWebsite(null);
        setIsModalOpen(true);
    };

    const handleOpenEdit = (record) => {
        setEditingWebsite(record);
        setIsModalOpen(true);
    };

    const handleSaveWebsite = async (values) => {
        try {
            const allowedDomains = parseCommaSeparated(values.allowedDomains);

            if (editingWebsite) {
                const docRef = doc(db, 'websites', editingWebsite.id);
                await updateDoc(docRef, {
                    website: values.website,
                    mainUrl: values.mainUrl,
                    allowedDomains: allowedDomains,
                    updatedAt: new Date(),
                });

                message.success(t.msgUpdateSuccess);

            } else {
                const webId = generateWebId();
                await setDoc(doc(db, 'websites', webId), {
                    id: webId,
                    website: values.website,
                    mainUrl: values.mainUrl,
                    allowedDomains: allowedDomains,
                    createdAt: new Date(),
                });
                message.success(t.msgSaveSuccess);
            }

            setIsModalOpen(false);
            setEditingWebsite(null);

        } catch (error) {
            //console.error(error);
            message.error(editingWebsite ? t.msgUpdateError : t.msgSaveError);
        }
    };

    const handleDelete = async (id) => {
        try {
            const checkQuery = query(
                collection(db, 'page_visits'),
                where('websiteId', '==', id),
                limit(1)
            );

            const snapshot = await getDocs(checkQuery);

            if (!snapshot.empty) {
                message.error(t.msgCannotDeleteHasVisits);
                return;
            }

            await deleteDoc(doc(db, 'websites', id));
            message.success(t.msgDeleteSuccess);
        } catch (error) {
            //console.error(error);
            message.error(t.msgDeleteError);
        }
    };

    const columns = [
        {
            title: t.masterDataWebsitesTableColumnTitleWebsiteName,
            dataIndex: 'website',
            key: 'website',
        },
        {
            title: t.masterDataWebsitesTableColumnTitleURL,
            dataIndex: 'mainUrl',
            key: 'mainUrl',
            render: (url) => {
                if (!url) return '-';
                return (
                    <a href={formatFullUrl(url)} target="_blank" rel="noopener noreferrer">
                        {url}
                    </a>
                );
            },
        },
        {
            title: t.masterDataWebsitesTableColumnTitleDomain,
            dataIndex: 'allowedDomains',
            key: 'allowedDomains',
            render: (domains) => (
                <Space size={[6, 6]} wrap>
                    {domains?.map((domain, index) => (
                        <Tag color="blue" key={index} style={{ margin: 0 }}>
                            {domain}
                        </Tag>
                    ))}
                </Space>
            ),
        },
        {
            title: 'ยอดเข้าชมรวม',
            dataIndex: 'totalVisits',
            key: 'totalVisits',
            width: 140,
            render: (count) => (
                <Tag color="geekblue" style={{ fontSize: '13px', fontWeight: 600 }}>
                    {(count || 0).toLocaleString()} {t.suffixVisits}
                </Tag>
            ),
        },

        {
            title: t.masterDataWebsitesTableColumnTitleTools,
            key: 'action',
            width: 240,
            render: (_, record) => (
                <Space>
                    <Button
                        size="small"
                        type="dashed"
                        icon={<CodeOutlined />}
                        onClick={() => setScriptWebsite(record)}
                    >
                        {t.btnScript}
                    </Button>

                    <Button
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => handleOpenEdit(record)}
                    >
                        {t.btnEdit}
                    </Button>
                    <Popconfirm
                        title={t.confirmDeleteTitle}
                        description={t.confirmDeleteDesc}
                        onConfirm={() => handleDelete(record.id)}
                        okText={t.btnConfirmDelete}
                        cancelText={t.btnCancel}
                    >
                        <Button size="small" danger icon={<DeleteOutlined />}>
                            {t.btnDelete}
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px',
                }}
            >
                <Title level={3} style={{ marginBottom: '20px' }}>
                    {t.masterDataWebsitesTable}
                </Title>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={handleOpenAdd}
                >
                    {t.btnAdd}
                </Button>
            </div>

            <Table
                dataSource={websites}
                columns={columns}
                rowKey="id"
                loading={loading}
                pagination={{ pageSize: 10 }}
                rowClassName={(_, index) => (index % 2 === 0 ? 'table-row-odd' : 'table-row-even')}
            />

            <WebsiteModal
                open={isModalOpen}
                onSave={handleSaveWebsite}
                onCancel={() => {
                    setIsModalOpen(false);
                    setEditingWebsite(null);
                }}
                initialData={editingWebsite}
                t={t}
            />

            {scriptWebsite && (
                <ScriptModal
                    open={true}
                    websiteData={scriptWebsite}
                    onCancel={() => setScriptWebsite(null)}
                    t={t}
                />
            )}
        </div>
    );
}

export default WebsiteList;