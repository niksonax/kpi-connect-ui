import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const HumanResourcesIndex = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("HumanResources.HumanResourcesIndex")}</div>;
};

export default HumanResourcesIndex;
