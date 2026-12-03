import styled from 'styled-components';

export const RegisterPageContainer = styled.div`
    min-height: 100vh;
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
`;

export const Card = styled.div`
    background: white;
    border-radius: 20px;
    padding: 3rem;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
    border: 2px solid #1a1a1a;
    width: 100%;
    max-width: 450px;
`;

export const Title = styled.h1`
    font-size: 2rem;
    font-weight: 700;
    color: #1a1a1a;
    text-align: center;
    margin-bottom: 2rem;
    letter-spacing: -0.025em;
`;

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
`;

export const FormGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`;

export const Label = styled.label`
    font-weight: 600;
    color: #1a1a1a;
    font-size: 0.9rem;
    letter-spacing: -0.01em;
`;

export const Input = styled.input`
    padding: 0.75rem 1rem;
    border: 1.5px solid #e5e5e5;
    border-radius: 8px;
    font-size: 1rem;
    transition: all 0.2s ease;
    color: #1a1a1a;
    
    &:focus {
        outline: none;
        border-color: #1a1a1a;
        color: #1a1a1a;
        box-shadow: 0 0 0 3px rgba(26, 26, 26, 0.1);
    }
    
    &.error {
        border-color: #dc3545;
    }
`;

export const ErrorMessage = styled.div`
    color: #dc3545;
    font-size: 0.875rem;
    font-weight: 500;
`;

export const SubmitButton = styled.button`
    background: #1a1a1a;
    color: white;
    border: none;
    padding: 0.875rem;
    border-radius: 8px;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.2s ease;
    margin-top: 1rem;
    
    &:hover {
        background: #000000;
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    
    &:disabled {
        background: #cccccc;
        cursor: not-allowed;
        transform: none;
    }
`;

export const LoginLink = styled.div`
    text-align: center;
    margin-top: 2rem;
    color: #666;
    
    a {
        color: #1a1a1a;
        font-weight: 600;
        text-decoration: none;
        
        &:hover {
            text-decoration: underline;
        }
    }
`;
