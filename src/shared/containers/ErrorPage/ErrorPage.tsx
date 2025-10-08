import { useLocation } from 'react-router';

import { Flex, Typography } from '@common/ui-kit';

import { spaces } from '../../constants/constants';
import { ERROR_PAGE } from './constants';

import styled from 'styled-components';

const { Title, Paragraph } = Typography;

const StyledWrap = styled.div`
  background-color: ${({ theme }) => theme.bg.white};
  padding: ${({ theme }) => theme.spaces.l};
  margin: ${({ theme }) => theme.spaces.l};
  border-radius: ${({ theme }) => theme.borderRadius.xs};
  box-shadow: ${({ theme }) => theme.boxShadows.center};
  & h3.ant-typography {
    margin-top: 0;
  }
`;

export const ErrorPage = () => {
  const location = useLocation();
  const { title, status, children } =
    ERROR_PAGE[location.pathname.replace('/', '')] ?? ERROR_PAGE['404'];

  return (
    <StyledWrap>
      <Flex gap={spaces.s}>
        <Title level={3}>
          {title} {status}
        </Title>
      </Flex>
      <Paragraph>Что-то пошло не так...</Paragraph>
      {children}
    </StyledWrap>
  );
};
