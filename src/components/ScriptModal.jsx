import { Modal, Button, Typography, Input, App } from 'antd';
import { CopyOutlined, CheckOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { generateTrackerScript } from '../utils/helpers';

const { Paragraph, Text } = Typography;
const { TextArea } = Input;

function ScriptModal({ open, websiteData, onCancel, t }) {
    const { message } = App.useApp();
    const [copied, setCopied] = useState(false);

    const scriptSnippet = generateTrackerScript(websiteData.id);

    const handleCopy = () => {
        navigator.clipboard.writeText(scriptSnippet);
        setCopied(true);
        message.success(t.msgCopySuccess);

        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Modal
            title={`${t.modalScriptTitle} ${websiteData.website || ''}`}
            open={open}
            onCancel={onCancel}
            footer={[
                <Button key="close" onClick={onCancel}>
                    {t.btnCancel}
                </Button>,
                <Button
                    key="copy"
                    type="primary"
                    icon={copied ? <CheckOutlined /> : <CopyOutlined />}
                    onClick={handleCopy}
                >
                    {copied ? (t.btnCopied) : (t.btnCopy)}
                </Button>,
            ]}
            width={600}
        >
            <Paragraph style={{ marginTop: '12px', color: '#595959' }}>
                {t.scriptInstruction}
            </Paragraph>

            <div style={{ marginBottom: '8px' }}>
                <Text strong>{t.titleWebsiteId}</Text>
                <Text code>{websiteData.id}</Text>
            </div>

            <TextArea
                value={scriptSnippet}
                rows={6}
                readOnly
                style={{
                    fontFamily: 'monospace',
                    backgroundColor: '#f5f5f5',
                    color: '#1f1f1f',
                    fontSize: '13px',
                    borderRadius: '6px',
                }}
            />
        </Modal>
    );
}

export default ScriptModal;