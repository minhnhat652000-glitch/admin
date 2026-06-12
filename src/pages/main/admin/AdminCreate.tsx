'use client';

import { Card, Button, Radio, Switch, message, notification } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Field } from 'react-final-form';
import { useNavigate } from 'react-router-dom';
import FinalFormWrapper from '../../../components/FinalFormWrapper';
import FormField from '../../../components/FormField';
import { useTranslation } from "react-i18next";
import BreadcrumbData from "../../../components/Breadcrum";
import { Register } from '../../../api/brand';
import { useState } from 'react';
import Title from 'antd/es/skeleton/Title';


export default function CreateAdminPage() {
  const router = useNavigate();
  const { t } = useTranslation()
  // const [user, setUSer] = useState

  function handleSubmitCallId() {
    const id = document.getElementById('submitUpdateUser')
    id?.click()
  }


  const handleSubmit = async (values: any) => {
    const formData = new FormData()
    formData.append('password', values.password)
    formData.append('first_name', values.first_name)
    formData.append('last_name', values.last_name)
    formData.append('phone', values.phone)
    formData.append('email', values.email)
    console.log('data', values)
    try {
      const res = await Register(formData);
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

  const itemBC = [{ title: 'Dashboard', href: '/dashboard' },{title: "List User", href:'/list-user'} ,{ title: 'Create User' }]


  return (
    <div>
      <div>
        <BreadcrumbData title={'User'} item={itemBC} />
      </div>
      <div className="p-6">
        {/* Back */}
        <Button
          type="link"
          icon={<ArrowLeftOutlined />}
          onClick={() => router('/list-user')}
        >
          Quay về trang danh sách
        </Button>

        <Card title="Tạo tài khoản " className="rounded-2xl shadow-sm">
          <FinalFormWrapper
            onSubmit={handleSubmit}
            labelButton={'Lưu'}
            idButton='submitUpdateUser'
            classNameButton="bg-blue-600 text-white block ms-auto hidden"
          >
            <div className='mb-4'>
              <FormField
                name="first_name"
                component='input'
                label='Tên'
                placeholder='Vui lòng nhập tên'
                validate={(v) => (!v ? 'Bắt buộc nhập' : undefined)}
                className='w-full '
              />
            </div>

            <div className='mb-4'>
              <FormField
                name="last_name"
                component='input'
                label='Họ'
                placeholder='Vui lòng nhập Họ'
                validate={(v) => (!v ? 'Bắt buộc nhập' : undefined)}
                className='w-full '
              />
            </div>

            <div className='mb-4'>
              <FormField
                name="phone"
                label={'Số điện thoại'}
                component='input'
                placeholder={'Vui lòng nhập số điện thoại'}
                validate={(v) => (!v ? 'Bắt buộc nhập' : undefined)}
                className='w-full '
              />
            </div>

            <div className='mb-4'>
              <FormField
                name="email"
                label="Email"
                component='input'
                placeholder={'Vui lòng nhập email'}
                validate={(value) => {
                  if (!value) return "Vui lòng nhập email";
                  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                  if (!emailRegex.test(value)) {
                    return 'Email không đúng định dạng';
                  }
                }}
                className='w-full '
              />
            </div>

            <div className='mb-4'>
              <FormField
                name="password"
                label={'Mật khẩu'}
                type="password"
                component='password'
                placeholder={'Vui lòng nhập mật khẩu'}
                validate={(value) => {
                  console.log(value)
                  if (!value) return 'Vui lòng nhập mật khẩu';

                  const passwordRegex =
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

                  if (!passwordRegex.test(value)) {
                    return 'Mật khẩu phải ≥ 8 ký tự, gồm chữ thường, chữ hoa và số';
                  }
                }}
                className='mt-1 w-full px-3 py-2 border rounded-lg focus:ring-blue-500 focus:outline-none focus:ring-2'
              />
            </div>

            <div className='mb-4'>
              <Field name="status" type="checkbox">
                {({ input }) => (
                  <div className="flex items-center gap-3">
                    <span>{'Trạng Thái'}</span>
                    <Switch
                      checked={input.value}
                      onChange={input.onChange}
                      checkedChildren={'Hoạt động'}
                      unCheckedChildren={'Không hoạt động'}
                    />
                  </div>
                )}
              </Field>
            </div>
            <div className='flex justify-end items-center gap-4'>
                <button className='px-4 py-3 bg-gray-300 rounded-lg text-white font-medium hover:bg-gray-400 hover:text-black'  onClick={() => router('/list-user')}>
                    Đóng                  
                </button>
                <button className='px-4 py-3 bg-blue-600 rounded-lg text-white font-medium hover:bg-gray-300 hover:text-black'  onClick={handleSubmitCallId}>
                    Lưu                  
                </button>
            </div>
          </FinalFormWrapper>
        </Card>
      </div>
    </div>

  );
}
