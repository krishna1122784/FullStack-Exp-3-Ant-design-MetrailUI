import styled from 'styled-components';

const CustomButton = styled.button`
  background: ${props => props.primary ? 'linear-gradient(135deg, #6e8efb 0%, #a777e3 100%)' : '#fff'};
  color: ${props => props.primary ? 'white' : '#6e8efb'};
  border: 2px solid #6e8efb;
  padding: 12px 30px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  margin: 10px;

  &:hover {
    transform: scale(1.1) rotate(-2deg);
    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
    background: ${props => props.primary ? 'linear-gradient(135deg, #a777e3 0%, #6e8efb 100%)' : '#f8f9ff'};
  }

  &:active {
    transform: scale(0.95);
  }
`;

export default CustomButton;