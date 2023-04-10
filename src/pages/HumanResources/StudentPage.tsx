import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const StudentPage = (props: Props) => {
  const { t } = useTranslation();

  return <div>{t("HumanResources.StudentPage")}</div>;
};

export default StudentPage;
