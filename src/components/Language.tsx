import { Dropdown, type MenuProps, Space } from 'antd';
import { useState } from 'react';
import i18n from 'i18next';
import vi from '../assets/VI.png'
import en from '../assets/EN.png'
type Lang = 'vi' | 'en';

const LANG_LABEL: Record<Lang, string> = {
    vi: vi,
    en: en
};

const Language = () => {
    const [lang, setLang] = useState<Lang>(
       (localStorage.getItem('language') as Lang) || 'vi'
    );

    const onClick: MenuProps['onClick'] = ({ key }) => {
        const newLang = key as Lang;
        setLang(newLang);
        i18n.changeLanguage(newLang);
         localStorage.setItem('language', newLang); 
    };

    const items: MenuProps['items'] = [
        {
            key: 'vi',
            label: (
                <div className="flex items-center gap-2">
                    <img src={LANG_LABEL['vi']} className="w-8" />
                </div>
            )
        },
        {
            key: 'en',
            label: (
               <div className="flex items-center gap-2">
                    <img src={LANG_LABEL['en']} className="w-8" />
                </div>
            )
        }
    ];

    return (
        <Dropdown menu={{ items, onClick, selectedKeys: [lang] }} trigger={['click']} className=''>
            <div className='flex items-center cursor-pointer p-2 hover:bg-blue-200 rounded-lg'>
                <img
                    src={LANG_LABEL[lang]}
                    alt={lang}
                    className="w-10 cursor-pointer"
                />
            </div>
        </Dropdown>
    );
};

export default Language;