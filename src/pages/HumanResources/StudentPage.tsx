import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const StudentPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("HumanResources.StudentPage")}</div>;
};

export default StudentPage;
