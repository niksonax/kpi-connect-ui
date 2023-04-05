import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const PositionPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("HumanResources.PositionPage")}</div>;
};

export default PositionPage;
