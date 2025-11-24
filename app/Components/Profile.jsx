//dropdown
import React from 'react';
import { Dropdown, Space } from 'antd';
import { CgProfile } from "react-icons/cg";
import { IoIosLogOut } from "react-icons/io";
import { LuClock4 } from "react-icons/lu";
import { MdOutlineSubscriptions } from "react-icons/md";
import { MdOutlineAccountBox } from "react-icons/md";
import { IoMdHeartEmpty } from "react-icons/io";

import Link from 'next/link';


const items = [
  {
    key: '1',
    label: (
      <Link href="/account/manageprofile">Manage Profile</Link>
    ),
    icon: <CgProfile />,
  },
  {
    key: '2',
    label: (
    <Link href="/account/subscriptions">Subscriptions</Link>
    ),
    icon: <MdOutlineSubscriptions />,
    
  },
  {
    key: '3',
    label: (
    <Link href="/account/watchhistory">Watch History</Link>
    ),
    icon: <LuClock4 />,
  },
  {
    key: '6',
    label: (
    <Link href="/account/wishlist">Wishlist</Link>
    ),
    icon: <IoMdHeartEmpty />,
  },
  {
    key: '4',
    label: (
    <Link href="/account/manageaccount">Manage Account</Link>   
    ),
    icon: <MdOutlineAccountBox />,
  },
  {
    key: '5',
    label: (
    <Link href="/">Logout</Link>
    ),
    icon: <IoIosLogOut />,
  },
];
const App = () => (
  <Dropdown menu={{ items }} overlayClassName="custom-dropdown">
    <a onClick={e => e.preventDefault()}>
      <Space>
        <CgProfile size="27"/>
      </Space>
    </a>
  </Dropdown>
);
export default App;