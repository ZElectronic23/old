
import React from 'react';

interface LogoProps {
    className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className }) => {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 1000 1000" 
            className={className}
            fill="none"
        >
            <path d="M523.5 137.9v-138H476.5v286l47-148zM523.5 862.1v138H476.5v-286l47 148z" fill="#FDE047" opacity="0.6"/>
            <path d="M523.5 137.9v350.2H568l-44.5-350.2zM568 488.1h183.1L568 305v183.1zM751.1 254l-57.9 51H739c3.1 0 6.2 0.3 9.3 0.8l2.8-51.8z" fill="#FDE047"/>
            <path d="M751.1 254l47 148-44.2 2.9c.7-6.2 1.1-12.5 1.1-18.8 0-46.9-19-89.4-49.7-120.3L751.1 254z" fill="url(#grad1)"/>
            <path d="M298.6 305l183.1 183.1H298.6V305z" fill="#FDE047"/>
            <path d="M248.9 746l57.9-51H261c-3.1 0-6.2-0.3-9.3-0.8l-2.8 51.8z" fill="#FDE047"/>
            <path d="M248.9 746l-47-148 44.2-2.9c-.7 6.2-1.1 12.5-1.1 18.8 0 46.9 19 89.4 49.7 120.3L248.9 746z" fill="url(#grad2)"/>
            <path d="M305 298.6H137.9L286 345.5 305 298.6zM695 701.4H862.1L714 654.5 695 701.4z" fill="#FDE047" opacity="0.6"/>
            <path d="M261 695H144.1c16.8 62.4 61.6 113.8 119.5 142.9l41.5-130-44.1-12.9zM739 305H855.9c-16.8-62.4-61.6-113.8-119.5-142.9l-41.5 130 44.1 12.9z" fill="#FDE047"/>
            <path d="M305 298.6L488.1 481.7l170.8-170.8-66.7-6.2L421.4 475.5l-66.2-66.2 36.3-104.3H305zM695 701.4L511.9 518.3 341.1 689.1l66.7 6.2 170.8-170.8 66.2 66.2-36.3 104.3H695z" fill="#FFF" opacity="0.9"/>
            
            <defs>
                <linearGradient id="grad1" x1="750" y1="300" x2="850" y2="450" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FDE047" />
                    <stop offset="100%" stopColor="#dba935" />
                </linearGradient>
                <linearGradient id="grad2" x1="250" y1="700" x2="150" y2="550" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FDE047" />
                    <stop offset="100%" stopColor="#dba935" />
                </linearGradient>
            </defs>
        </svg>
    );
};
