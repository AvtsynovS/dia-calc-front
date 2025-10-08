import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router';

import { Button, Flex, LayoutKit } from '@common/ui-kit';
import { LocalizationButton, LogoutIcon, spaces } from '@shared';

import styled from 'styled-components';

const { Content, Header } = LayoutKit;

const StyledHeader = styled(Header)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }) => `${theme.spaces.xs} ${theme.spaces.l}`};
  background-color: ${({ theme }) => theme.bg.secondary};
  box-shadow: ${({ theme }) => theme.boxShadows.bottom};
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const StyledBrand = styled(Flex)`
  cursor: pointer;

  & img {
    line-height: 1rem;
  }
`;

const StyledButton = styled(Button)`
  svg {
    max-width: 1rem;
  }
`;

export const Layout = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    setIsOpen(!isOpen);
  };

  return (
    <Flex vertical>
      <StyledHeader>
        <StyledBrand align="center" onClick={() => navigate('/')}>
          <img src={''} alt="Brand" />
        </StyledBrand>
        <Flex gap={`${spaces.m}`} align="center">
          <LocalizationButton />
          <StyledButton
            type="text"
            icon={<LogoutIcon />}
            onClick={handleLogout}
          />
        </Flex>
      </StyledHeader>
      <Flex>
        <Content>
          <Outlet />
        </Content>
      </Flex>
    </Flex>
  );
};
