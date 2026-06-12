import React from 'react';
import { Flex, Space, Table, Tag } from 'antd';
import type { TableProps } from 'antd';
import type { TableItem } from '../card/card';



export default function TableFiled({columns, data, pageSize, component} : any) {
  return <Table<TableItem> columns={columns} dataSource={data} components={component && component} pagination={{pageSize: pageSize}} scroll={{ x: 'max-content' }}/>
}