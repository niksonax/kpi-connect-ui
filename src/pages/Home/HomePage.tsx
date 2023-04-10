import React from 'react';
import { useTranslation } from 'react-i18next';

type Props = {};

const HomePage = (props: Props) => {

  const { t, i18n } = useTranslation();

  return (
    <div>{t("page.HomePage")}</div>
  );
};

export default HomePage;