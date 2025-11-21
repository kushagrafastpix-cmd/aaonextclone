'use client'
import React from 'react';
import { Tabs } from 'antd';
import ManageAccount from '../../Components/ManageAccount';
import ManagePersonal from '../../Components/ManagePersonal';
import ManageDevice from '../../Components/ManageDevice';

const App = () => {

  const items = [
    {
      key: '1',
      label: 'Account',
      children: <ManageAccount />,
    },
    {
      key: '2',
      label: 'Personal',
      children: <ManagePersonal />,
    },
    {
      key: '3',
      label: 'Manage Device',
      children: <ManageDevice />,
    },
  ];

  return <Tabs defaultActiveKey="1" items={items}/>;
};
export default App;