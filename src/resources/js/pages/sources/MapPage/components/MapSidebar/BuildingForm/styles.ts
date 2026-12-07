import styled from "styled-components";

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

export const FormGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`;

export const Label = styled.label`
    font-weight: 600;
    color: #333;
    display: flex;
    align-items: center;
    gap: 8px;
`;

export const Input = styled.input`
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;

    color: #777777;

    &:focus {
        outline: none;
        border-color: #000000;
    }
`;

export const Select = styled.select`
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;

    color: #777777;

    &:focus {
        outline: none;
        border-color: #000000;
    }
`;

export const TextArea = styled.textarea`
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    min-height: 80px;
    resize: vertical;

    color: #777777;

    &:focus {
        outline: none;
        border-color: #000000;
    }
`;

export const FormActions = styled.div`
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
    margin-top: 1rem;
`;

export const Button = styled.button<{ $variant?: 'primary' | 'secondary' }>`
    padding: 0.5rem 1rem;
    border: 1px solid ${props => props.$variant === 'primary' ? '#000000' : '#6c757d'};
    background: ${props => props.$variant === 'primary' ? '#000000' : 'transparent'};
    color: ${props => props.$variant === 'primary' ? 'white' : '#6c757d'};
    border-radius: 4px;
    cursor: pointer;

    &:hover {
        background: ${props => props.$variant === 'primary' ? '#000000' : '#6c757d'};
        color: white;
    }
`;

export const ModalTitle = styled.h3`
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a1a1a;
    margin: 0;
    letter-spacing: -0.025em;
`;
