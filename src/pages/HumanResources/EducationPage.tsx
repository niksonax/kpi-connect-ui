import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const EducationPage = (props: Props) => {
  const { t } = useTranslation();

  return <div>{t("HumanResources.EducationPage")}</div>;
};

export default EducationPage;
