import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const ScientificProjectPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("page.ScientificProjectPage")}</div>;
};

export default ScientificProjectPage;
