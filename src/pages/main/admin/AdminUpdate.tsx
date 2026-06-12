'use client';

import { Card, Button, Spin, notification, Switch, } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { App } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import FormField from '../../../components/FormField';
import BreadcrumbData from "../../../components/Breadcrum";
import { useTranslation } from "react-i18next";
import { DetailUser, UpdateUser } from '../../../api/brand';
import { Field } from 'react-final-form';

export default function EditAdminPage() {
  const router = useNavigate();
  const { t } = useTranslation()
  const user_id = useParams()
  const [initialValues, setInitialValues] = useState<any>();

  useEffect(() => {
    const fetchUser = async () => {
      console.log('user', user_id)
      const formData = new FormData()
      formData.append('user_id', String(user_id.id))
      try {
        const res = await DetailUser(formData);
        console.log(res)
        setInitialValues(res.data)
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

    fetchUser();
  }, []);

  function handleSubmitCallId() {
    const id = document.getElementById('submitUpdateUser')
    id?.click()
  }

  const handleSubmit = async (values: any) => {
    const formData = new FormData()
    formData.append('first_name', values.first_name)
    formData.append('last_name', values.last_name)
    formData.append('phone', values.phone)
    formData.append('email', values.email)
    formData.append('user_id', String(user_id.id))
    formData.append('is_activated', values.is_activated)

    console.log('data', values)
    try {
      const res = await UpdateUser(formData);
      notification.success({
        message: 'Thành công',
      });
      router('/list-user')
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

  if (!initialValues) {
    return (
      <div className="flex justify-center p-10">
        <Spin />
      </div>
    );
  }

  const itemBC = [{ title: 'Dashboard', href: '/dashboard' }, { title: "List User", href: '/list-user' }, { title: 'Update User' }]


  return (
    <div>
      <div>
        <BreadcrumbData title={'Người dùng'} item={itemBC} />
      </div>
      <div className="p-6 min-h-[76vh]">
        <Button
          type="link"
          icon={<ArrowLeftOutlined />}
          onClick={() => router('/list-user')}
        >
          {'Quay về trang danh sách'}
        </Button>

        <Card
          className="rounded-2xl shadow-sm"
          title={
            <>
              Chỉnh sửa tài khoản:{" "}
              <span className="font-bold text-blue-600">
                {initialValues.last_name} {initialValues.first_name}
              </span>
            </>
          }
        >
          <FinalFormWrapper
            onSubmit={handleSubmit}
            initialValues={initialValues}
            idButton='submitUpdateUser'
            labelButton={t('Save')}
            classNameButton="px-8 py-3 block ms-auto bg-blue-600 text-white rounded-lg hidden"
          >
            {/* NAME */}
            <FormField
              name="last_name"
              label='Họ'
              component="input"
              validate={(v) => (!v ? 'Bắt buộc nhập họ' : undefined)}
              className='w-full mb-3'
            />

            <FormField
              name="first_name"
              label='Tên'
              component="input"
              validate={(v) => (!v ? 'Bắt buộc nhập tên' : undefined)}
              className='w-full mb-3'
            />

            {/* EMAIL */}
            <FormField
              name="email"
              label="Email"
              component="input"
              className='w-full mb-3'
              validate={(value) => {
                if (!value) return "Vui lòng nhập email";
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                  return 'Email không đúng định dạng';
                }
              }}
            />

            <FormField
              name="phone"
              label="Số điện thoại"
              component="input"
              validate={(v) => (!v ? 'Bắt buộc nhập tên' : undefined)}
              className="w-full mb-3"
            />

            <div className='mb-4'>
              <Field name="is_activated" type="checkbox">
                {({ input }) => (
                  <div className="flex items-center gap-3">
                    <span>{'Trạng Thái'}</span>
                    <Switch
                      checked={input.value}
                      onChange={input.onChange}
                      checkedChildren={'Hoạt động'}
                      unCheckedChildren={'Ngưng hoạt động'}
                    />
                  </div>
                )}
              </Field>
            </div>

            <div className='flex justify-end items-center gap-4'>
              <button className='px-4 py-3 bg-gray-300 rounded-lg text-white font-medium hover:bg-gray-400 hover:text-black' onClick={() => router('/list-user')}>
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
