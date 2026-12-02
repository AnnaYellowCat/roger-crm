import { Link } from "@inertiajs/react";
import styled from "styled-components";

export const LayoutContainer = styled.div`
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: #ffffff;
`;

export const Header = styled.header`
    background: #000000;
    padding: 1rem 2rem;
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
    position: sticky;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    top: 0px;
    z-index: 1000;
    height: 80px;
`;

export const HeaderContent = styled.div`
    width: 100%;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

export const Logo = styled.h1`
    color: #ffffff;
    font-size: 1.8rem;
    font-weight: 700;
    letter-spacing: 2px;
    margin: 0;
`;

export const Nav = styled.nav`
    display: flex;
    gap: 2rem;
    align-items: center;
`;

export const NavLink = styled.a`
    color: #ffffff;
    text-decoration: none;
    font-weight: 500;
    transition: opacity 0.3s;
    cursor: pointer;
    
    &:hover {
        opacity: 0.7;
    }
`;

export const AuthButtons = styled.div`
    display: flex;
    gap: 1rem;
`;

export const Button = styled.button<{ variant?: 'primary' | 'outline' }>`
    padding: 0.75rem 1.5rem;
    border: ${props => props.variant === 'outline' ? '2px solid #ffffff' : 'none'};
    background: ${props => props.variant === 'outline' ? 'transparent' : '#ffffff'};
    color: ${props => props.variant === 'outline' ? '#ffffff' : '#000000'};
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;
    font-size: 0.9rem;
    
    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }
`;

export const MainContent = styled.main`
    flex: 1;
`;

export const Footer = styled.footer`
    background: #000000;
    color: #ffffff;
    padding: 3rem 2rem;
    margin-top: auto;
`;

export const FooterContent = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
`;

export const FooterSection = styled.div`
    h3 {
        color: #ffffff;
        margin-bottom: 1rem;
        font-size: 1.2rem;
    }

    p, a {
        color: #cccccc;
        line-height: 1.6;
        margin-bottom: 0.5rem;
    }

    a {
        text-decoration: none;

        &:hover {
            color: #ffffff;
        }
    }
`;

export const FooterBottom = styled.div`
    text-align: center;
    padding-top: 2rem;
    margin-top: 2rem;
    border-top: 1px solid #333333;
    color: #777777;
`;

export const UserMenu = styled.div`
    position: relative;
    display: flex;
    align-items: center;
    gap: 1rem;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 8px;
    transition: background-color 0.2s ease;

    &:hover {
        background: rgba(255, 255, 255, 0.1);
    }
`;

export const UserInfo = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
`;

export const UserName = styled.div`
    font-weight: 600;
    color: #ffffff;
    font-size: 0.9rem;
`;

export const UserEmail = styled.div`
    color: #ffffff;
    font-size: 0.75rem;
`;

export const DropdownMenu = styled.div`
    position: absolute;
    top: 100%;
    right: 0;
    background: white;
    border: 1px solid #e5e5e5;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    min-width: 200px;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.2s ease;

    ${UserMenu}:hover & {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }
`;

export const DropdownItem = styled.div<{ $danger?: boolean }>`
    padding: 0.75rem 1rem;
    color: ${props => props.$danger ? '#dc3545' : '#1a1a1a'};
    font-size: 0.9rem;
    cursor: pointer;
    transition: background-color 0.2s ease;

    &:hover {
        background: ${props => props.$danger ? '#ffe2e2ff' : '#d8d8d8ff'};
    }

    &:first-child {
        border-radius: 8px 8px 0 0;
    }

    &:last-child {
        border-radius: 0 0 8px 8px;
    }

    a {
        color: inherit;
        text-decoration: none;
        display: block;
        width: 100%;
    }
`;

export const AuthLink = styled(Link)<{ $primary?: boolean }>`
    padding: 0.75rem 1.5rem;
    border: ${props => props.$primary ? 'none' : '2px solid #ffffff' };
    background: ${props => props.$primary ? '#ffffff' : 'transparent'};
    color: ${props => props.$primary ? '#000000' : '#ffffff'};
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;
    font-size: 0.9rem;
    
    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }
`;
