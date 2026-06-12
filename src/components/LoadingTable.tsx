import { Alert, Button, Flex, Modal, Space, Spin } from "antd";
export default function LoadingTable({ loading }: any) {
    const contentStyle: React.CSSProperties = {
        padding: 50,
        background: 'rgba(0, 0, 0, 0.05)',
        borderRadius: 4,
    };

    const content = <div style={contentStyle} />;
    return (
        <>
            <Flex gap="middle" vertical className="py-10">
                <Flex gap="middle" justify="center">
                    <Spin tip="Loading" className="bg-white" size="large">
                        {content}
                    </Spin>
                </Flex>
            </Flex>
        </>
    );
}
