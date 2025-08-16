import React from 'react';
import styled from 'styled-components';
import { FaBook, FaMagic } from 'react-icons/fa';

const HeaderContainer = styled.header`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding: 1rem 0;
  margin-bottom: 2rem;
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: white;
  font-size: 1.5rem;
  font-weight: 700;
`;

const LogoIcon = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.2);
  padding: 8px 12px;
  border-radius: 12px;
  font-size: 1.2rem;
`;

const Tagline = styled.p`
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
  font-size: 0.9rem;
  font-weight: 400;
`;

function Header() {
  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo>
          <LogoIcon>
            <FaBook />
            <FaMagic />
          </LogoIcon>
          <div>
            <div>AI Storybook Creator</div>
            <Tagline>Create magical stories with AI</Tagline>
          </div>
        </Logo>
      </HeaderContent>
    </HeaderContainer>
  );
}

export default Header;
