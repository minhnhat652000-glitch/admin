import React from 'react';

type AvatarProps = {
    size?: number;
    name?: string;
    src?: string;
    bgColor?: string;
    textColor?: string;
};

export default function AvatarImage({ size = 44, name = '', src, bgColor = '#8b5cf6', textColor = '#fff' }: any) {
    function transform(value = '') {
        value = value.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        const strs = value.split(' ')
        const firstItem = strs[0]
        const lastItem = strs[strs.length - 1]
        const firstChar = firstItem ? firstItem.charAt(0) : ''
        const lastChar = lastItem ? lastItem.charAt(0) : ''
        return `${firstChar}${lastChar}`
    }

    return (
        <div
            style={{
                width: size,
                height: size,
                borderRadius: '50%',
                overflow: 'hidden',
                backgroundColor: bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                fontSize: size * 0.4,
                color: textColor,
                userSelect: 'none',
                flexShrink: 0,
            }}
        >
            {src ? (
                <img
                    src={src}
                    alt="avatar"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                    }}
                />
            ) : (
                transform(name) || '?'
            )}
        </div>
    );
};

