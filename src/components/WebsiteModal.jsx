import { useEffect } from 'react';
import { Modal, Form, Input } from 'antd';

function WebsiteModal({ open, initialData, onSave, onCancel, t }) {
    const [form] = Form.useForm();

    useEffect(() => {
        if (open) {
            if (initialData) {
                form.setFieldsValue({
                    website: initialData.website,
                    mainUrl: initialData.mainUrl,
                    allowedDomains: initialData.allowedDomains?.join(', ') || ''
                });
            } else {
                form.resetFields();
            }
        }
    }, [open, initialData, form]);

    const handleFinish = (values) => {
        onSave(values);
        //form.resetFields();
    };


    const handleCancel = () => {
        form.resetFields();
        onCancel();
    };

    return (
        <Modal
            title={initialData ? t.modalEditTitle : t.modalAddTitle}
            open={open}
            onOk={() => form.submit()}
            onCancel={handleCancel}
            okText={t.btnSave}
            cancelText={t.btnCancel}
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={handleFinish}
                style={{ marginTop: '16px' }}
            >

                <Form.Item
                    label={t.colWebsiteName}
                    name="website"
                    rules={[{ required: true, message: t.msgRequiredWebsiteName }]}
                >
                    <Input placeholder={t.placeholderWebsiteName} />
                </Form.Item>

                <Form.Item
                    label={t.colMainUrl}
                    name="mainUrl"
                    rules={[
                        { required: true, message: t.msgRequiredMainUrl },
                        { type: 'url', message: t.msgErrorMainUrl },
                    ]}
                >
                    <Input placeholder={t.placeholderMainUrl} />
                </Form.Item>

                <Form.Item
                    label={t.colAllowedDomains}
                    name="allowedDomains"
                    rules={[{ required: true, message: t.msgRequiredAllowedDomains }]}
                >
                    <Input placeholder={t.placeholderAllowedDomains} />
                </Form.Item>
            </Form>
        </Modal>
    );
}

export default WebsiteModal;
