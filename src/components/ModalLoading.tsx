import { Button, Modal, Space } from "antd";
import { useEffect, useState } from "react";
import RobotLoading from '../assets/robot_loading.gif'
export default function ModalLoading({ loading }: any) {
    const [open, setOpen] = useState(false);

    const showModal = (loading: boolean) => {
        setOpen(loading);
    };
    const handleOk = () => {
        setOpen(false);
    };

    const handleCancel = (loading: boolean) => {
        setOpen(loading);
    };
    useEffect(() => {
    }, [open]);
    return (
        <>
            <Space>
                <Button type="primary" onClick={() => showModal(loading)}>
                </Button>
            </Space>
            <Modal
                open={loading}
                title=""
                onOk={handleOk}
                onCancel={() => handleCancel(loading)}
                maskClosable={false}
                closable={false}
                footer={(_, { OkBtn, CancelBtn }) => (
                    <>
                     
                    </>
                )}
            >
                <div className="flex items-center justify-center flex-col py-8">
                    <div>
                        <img src={RobotLoading} alt="" />
                    </div>
                    <div className="mt-6 text-center">
                        <span className="text-[18px] font-bold">AI đang trong quá trình phân tích.</span>
                        <p className="text-[16px] italic">Xin vui lòng chờ trong ít phút và không được tắt trình duyệt !!!</p>
                    </div>
                </div>

            </Modal>
        </>
    );
}
