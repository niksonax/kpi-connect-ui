import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const EducationPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("HumanResources.EducationPage")}</div>;
};

export default EducationPage;
