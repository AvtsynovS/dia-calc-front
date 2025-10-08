import { Flex, Typography } from '@common/ui-kit';
import { useTranslate } from '@shared';

const { Title } = Typography;

export const HomePage = () => {
  const translate = useTranslate();

  return (
    <Flex>
      <Title level={3}>{translate('page.title.home')}</Title>
    </Flex>
  );
};
