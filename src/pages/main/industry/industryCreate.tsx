'use client';

import { Card, Button, Switch, message, notification } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Field } from 'react-final-form';
import { useNavigate } from 'react-router-dom';
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import FormField from '../../../components/FormField';
import BreadcrumbData from "../../../components/Breadcrum";
import dayjs from 'dayjs';
import { CreateIndustry } from '../../../api/brand';


type CreateAdminForm = {
  name: string;
  status: boolean;
};

export default function CreateIndustryPage() {
  const router = useNavigate();

  function handleSubmitCallId() {
    const id = document.getElementById('submitUpdateIndustry')
    id?.click()
  }

  const handleSubmit = async (values: CreateAdminForm) => {
    const formData = new FormData()
    formData.append('name', values.name)
    formData.append('status', String(values.status))
    console.log('data', values)
    try {
      const res = await CreateIndustry(formData);
      notification.success({
        message: 'Thành công',
      });
      router('/list-industry')
    } catch (err: any) {
      console.log(err)
      if (err.status_code === 500) {
        notification.error({
          message: 'Thất bại',
          description: err?.response?.data?.message,
          style: {
            backgroundColor: '#fee2e2',
            border: '1px solid #fca5a5',
          },
        });
      } else {
        notification.error({
          message: 'Thất bại',
          description: err?.response?.data?.message,
          style: {
            backgroundColor: '#fee2e2',
            border: '1px solid #fca5a5',
          },
        });
      }
    }
  };

  const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: 'Lĩnh vực', href:'/list-industry' }, { title: 'Tạo Lĩnh vực' }] 

  return (
    <div>
      <div>
        <BreadcrumbData title='Lĩnh vực' item={itemBC} />
      </div>
      <div className="p-6 min-h-[75vh]">
        {/* Back */}
        <Button
          type="link"
          icon={<ArrowLeftOutlined />}
          onClick={() => router('/list-industry')}
        >
          Quay lại danh sách
        </Button>

        <Card title="Tạo lĩnh vực" className="rounded-2xl shadow-sm">
          <FinalFormWrapper
            onSubmit={handleSubmit}
            labelButton="Lưu"
            idButton='submitUpdateIndustry'
            classNameButton="bg-blue-600 text-white block ms-auto hidden"
            initialValues={{
              status: true,
            }}
          >
            <div className='mb-4'>
              <FormField
                name="name"
                component='input'
                label="Tên lĩnh vực"
                placeholder="Nhập tên lĩnh vực"
                validate={(v) => (!v ? 'Bắt buộc nhập' : undefined)}
                className='w-full '
              />
            </div>

            <div className='mb-4'>
              <Field name="status" type="checkbox">
                {({ input }) => (
                  <div className="flex items-center gap-3">
                    <span>Trạng thái</span>
                    <Switch
                      checked={input.value}
                      onChange={input.onChange}
                      checkedChildren="Hoạt động"
                      unCheckedChildren="Ngưng hoạt động"
                    />
                  </div>
                )}
              </Field>
            </div>
            <div className='flex justify-end items-center gap-4'>
              <button className='px-4 py-3 bg-gray-300 rounded-lg text-white font-medium hover:bg-gray-400 hover:text-black' onClick={() => router('/list-industry')}>
                Đóng
              </button>
              <button className='px-4 py-3 bg-blue-600 rounded-lg text-white font-medium hover:bg-gray-300 hover:text-black' onClick={handleSubmitCallId}>
                Lưu
              </button>
            </div>
          </FinalFormWrapper>
        </Card>
      </div>
    </div>

  );
}
