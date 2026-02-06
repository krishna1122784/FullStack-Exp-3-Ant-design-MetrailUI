import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(110, 142, 251, 0.5); }
  70% { box-shadow: 0 0 0 15px rgba(110, 142, 251, 0); }
  100% { box-shadow: 0 0 0 0 rgba(110, 142, 251, 0); }
`;

const CustomButton = styled.button`
  background: ${props => props.primary ? 'linear-gradient(45deg, #6e8efb, #a777e3)' : 'transparent'};
  color: ${props => props.primary ? 'white' : '#6e8efb'};
  border: 2px solid #6e8efb;
  padding: 12px 35px;
  font-size: 1rem;
  font-weight: bold;
  border-radius: 30px;
  cursor: pointer;
  margin: 10px;
  transition: 0.3s;
  animation: ${props => props.primary ? pulse : 'none'} 2s infinite;

  &:hover {
    transform: translateY(-3px) scale(1.05);
    background: ${props => props.primary ? 'linear-gradient(45deg, #a777e3, #6e8efb)' : '#f0f4ff'};
  }

  &:active { transform: scale(0.95); }
`;

export default CustomButton;