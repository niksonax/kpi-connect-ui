import React from "react";
import { useTranslation } from 'react-i18next';

type Props = {};

const TeacherPage = (props: Props) => {
  const { t, i18n } = useTranslation();
  return <div>{t("HumanResources.TeacherPage")}</div>;
};

export default TeacherPage;
