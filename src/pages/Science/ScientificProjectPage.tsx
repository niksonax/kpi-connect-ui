import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const ScientificProjectPage = (props: Props) => {
  const { t } = useTranslation();

  return <div>{t("page.ScientificProjectPage")}</div>;
};

export default ScientificProjectPage;
